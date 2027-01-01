import { setLocaleData } from '@wordpress/i18n';

// The standalone apps use the same dictionary as the Sunrice plugin.
const { messages } = (window as Window & { cffAdmin?: { messages?: Record<string, string> } }).cffAdmin ?? {};
if (messages) {
  setLocaleData(Object.fromEntries(Object.entries(messages).map(([key, value]) => [key, [value]])), 'chatflow-forms');
}
