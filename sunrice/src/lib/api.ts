import { useMemo } from 'react';
import { AdminApi, ApiError, type AdminConfig } from '@chatflow/builder/api';
import { __ } from '@/lib/i18n';

export { AdminApi, ApiError, can, errorMessage } from '@chatflow/builder/api';
export type { AdminConfig, Capability, FormDTO, FormSchema, FormSettings } from '@chatflow/builder/api';

/**
 * The shared client, with the panel's own rule that a form keeps a name: a save without one is
 * refused here, in the form the server refuses other values, so the builder marks the field. A
 * reused key or stored value, which the server names apart, gets the same form.
 */
class PanelApi extends AdminApi {
  async request<T>(path: string, method = 'GET', body?: unknown, signal?: AbortSignal): Promise<T> {
    if (method === 'PUT' && /^admin\/forms\/\d+$/.test(path) && !String((body as { title?: unknown }).title ?? '').trim())
      throw refused('/title', 'missing_title', __('Give the form a name.'));
    try {
      return await super.request<T>(path, method, body, signal);
    } catch (error) {
      if (error instanceof ApiError && error.code === 'cff_immutable_id' && typeof error.data.path === 'string') throw refused(error.data.path, 'immutable', error.message);
      // Translate here so autosave, dialogs and toasts use the same words. Keep the code and field details.
      if (error instanceof ApiError) error.message = __(error.message);
      else if (error instanceof TypeError) throw new Error(__('The request failed. Please try again.'));
      throw error;
    }
  }
}

function refused(path: string, code: string, message: string): ApiError {
  return new ApiError('cff_invalid_schema', message, 422, { errors: [{ path, code, message }] });
}

/** The admin JSON API client for a page's `config` prop (restUrl under the panel, the CSRF token). */
export function useAdminApi(config: AdminConfig): AdminApi {
  return useMemo(() => new PanelApi(config), [config]);
}
