import { renderHook } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { useAdminApi, type AdminConfig } from '@/lib/api';
import words from '../../lang/id.json';

vi.mock('@imajiner/admin-sdk', () => ({ t: (key: keyof typeof words) => words[key] ?? key }));
afterEach(() => vi.unstubAllGlobals());

it.each([
  ['cff_not_found', 'Form not found.', 'Formulir tidak ditemukan.'],
  ['cff_submit_rate_limit', 'Too many submissions from this address. Please wait before submitting again.', 'Terlalu banyak kiriman dari alamat ini. Tunggu sebentar, lalu kirim lagi.'],
  ['cff_storage_error', 'The request could not be saved.', 'Perubahan belum tersimpan. Coba lagi.'],
])('shows %s in the panel language and keeps the API details', async (code, message, translated) => {
  const data = { retryAfter: 60 };
  vi.stubGlobal('fetch', async () => Response.json({ code, message, data }, { status: 429 }));
  const { result } = renderHook(() => useAdminApi({ restUrl: '/api/' } as AdminConfig));
  await expect(result.current.request('admin/forms')).rejects.toMatchObject({ code, message: translated, data });
});
