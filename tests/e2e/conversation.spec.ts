import { test, expect } from '@playwright/test';
import { form, session } from '../js/runtime/helpers';

// Keep every request inside the fixture, including uploads and the final submission.
for (const [width, height] of [[360, 415], [390, 844], [1280, 800]]) {
  test(`inline conversation at ${width}x${height}`, async ({ page }) => {
    const menu = form();
    menu.form.id = 7;
    menu.form.purpose = { question: 'Apa yang bisa kami bantu?', choices: ['Website saya bermasalah', 'Saya ingin membuat website', 'Website saya lambat', 'Saya ingin melacak pengunjung', 'Saya ingin mengubah tampilan website', 'Saya butuh saran memilih website', 'Saya punya pertanyaan lain'] };
    const target = form([
      { id: 'site', key: 'site', label: 'Alamat website', messages: ['Apa alamat website Anda? Contohnya contoh.id. Kalau belum punya, tulis “belum punya”.'], type: 'short_text', required: true, settings: { inputMode: 'url' } },
      { id: 'message', key: 'message', label: 'Pesan', messages: ['Apa kendalanya?', 'Ceritakan apa yang terjadi.'], type: 'long_text', required: true },
      { id: 'file', key: 'file', label: 'Lampiran', messages: ['Ada tangkapan layar?'], type: 'file_upload' },
      { id: 'name', key: 'name', label: 'Nama Anda', messages: ['Siapa nama Anda?'], type: 'short_text', required: true },
      { id: 'email', key: 'email', label: 'Email', messages: ['Ke alamat email mana kami bisa membalas?'], type: 'email', required: true },
      { id: 'phone', key: 'phone', label: 'Nomor telepon', messages: ['Berapa nomor telepon Anda?'], type: 'phone', required: true },
      { id: 'consent', key: 'consent', label: 'Saya setuju dihubungi.', messages: ['Boleh kami menghubungi Anda?'], type: 'consent', required: true },
    ]);
    target.features.fieldTypes = target.form.schema.steps.map(step => step.type);
    target.features.uploads = true;
    target.form.session.savePartial = false;
    target.form.session.resumeEnabled = false;
    let submitted = 0;
    await page.setViewportSize({ width, height: width === 360 ? 740 : height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.route('**/*', route => {
      const path = new URL(route.request().url()).pathname;
      if (path === '/') return route.fulfill({ contentType: 'text/html', body: `<!doctype html><html lang="id">
        <style>body{margin:0 auto;max-width:640px;background:#edf8ff;color:#211a52;font:16px system-ui}header{height:56px;display:flex;align-items:center;justify-content:space-around;background:white}</style>
        <header><strong>Studio</strong>Balasan lewat email<button onclick="document.querySelector('cff-chat').dispatchEvent(new Event('cff:restart'))">Mulai ulang</button></header>
        <cff-chat data-form-id="7" data-mode="inline" data-presentation="conversation" data-rest-url="/api/" style="height:calc(100dvh - 56px)">
          <script type="application/json" data-cff-schema>${JSON.stringify(menu)}</script>
        </cff-chat></html>` });
      if (path.endsWith('/submit')) {
        submitted++;
        return route.fulfill({ json: { submission: { uuid: 'test' }, ending: { messages: ['Terima kasih!'], buttons: [] } } });
      }
      return route.fulfill({ json: path.endsWith('/purpose/0') ? target : path.endsWith('/start-token') ? { startToken: 'test', version: 1 } :
        path.endsWith('/uploads') ? { uploadId: session().sessionId } : session() });
    });
    await page.goto('https://fixture.test/');
    await page.addScriptTag({ path: 'dist/runtime/runtime.js', type: 'module' });
    await expect(page.locator('.bot').first()).toBeInViewport({ ratio: 1 });
    await page.getByText('Website saya bermasalah').click();
    await expect(page.locator('#input-site')).toBeFocused();
    await page.setViewportSize({ width, height });
    await expect(page.locator('header')).toHaveCount(1);
    const thread = page.locator('.conversation');
    const reply = page.locator('.reply-bar');
    const check = async () => {
      await expect.poll(() => thread.evaluate(el => {
        const prompt = el.querySelector('.step:last-of-type .bot:last-of-type')!.getBoundingClientRect();
        const bounds = el.getBoundingClientRect();
        return !scrollY && el.scrollWidth === el.clientWidth && prompt.top >= bounds.top && prompt.bottom <= bounds.bottom + 1;
      })).toBe(true);
      await expect(reply).toBeInViewport({ ratio: 1 });
    };
    await check();
    await expect(page.locator('.user svg')).toBeVisible();
    await expect(page.locator('.user')).toHaveAccessibleName(/Ubah/);
    await page.locator('header button').click();
    await expect(page.getByRole('alertdialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('header button')).toBeFocused();
    await page.locator('.user').click();
    await page.getByText('Website saya bermasalah').click();
    for (const [id, value] of [['site', 'contoh.test'], ['message', 'Halaman utama tidak bisa dibuka.'], ['name', 'Ana'], ['email', 'ana@example.test'], ['phone', '081234567890']]) {
      const input = page.locator('#input-' + id);
      await expect(input).toBeFocused();
      await check();
      if (id === 'site') {
        await page.keyboard.press('Enter');
        await expect(page.locator('.field-error')).toBeVisible();
      }
      await input.fill(value);
      if (id === 'message') {
        const tips = await page.locator('.step').last().locator('.bot').evaluateAll(nodes => nodes.map(el => getComputedStyle(el, '::before').content !== 'none'));
        expect(tips).toEqual([true, false]);
        await input.dispatchEvent('keydown', { key: 'Enter', isComposing: true });
        await expect(input).toBeFocused();
        await page.keyboard.press('Shift+Enter');
        await expect(input).toHaveValue(value + '\n');
      }
      await reply.getByRole('button').click();
      if (id === 'message') {
        await expect(page.getByLabel('Pilih berkas')).toBeFocused();
        await expect(page.locator('.attachment .link-button')).toHaveText('Lewati');
        await page.locator('input[type=file]').setInputFiles({ name: 'contoh.png', mimeType: 'image/png', buffer: Buffer.from('fixture') });
        await expect(page.locator('#input-name')).toBeVisible();
        await page.locator('.step .user').filter({ hasText: 'contoh.png' }).click();
        await page.locator('.attachment .link-button').click();
      }
    }
    await page.getByRole('checkbox').check();
    await page.locator('.active form button').click();
    await expect(page.locator('.final button')).toBeFocused();
    expect(submitted).toBe(0);
    await page.locator('.final button').click();
    await expect(page.locator('.ending').getByText('Terima kasih!')).toBeInViewport();
    expect(submitted).toBe(1);
    await page.locator('header button').click();
    await page.getByRole('alertdialog').getByRole('button').first().click();
    await expect(page.locator('.chip').first()).toBeInViewport();
  });
}
