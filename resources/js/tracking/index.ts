import { safeLocalStorage } from '../runtime/persistence';
import type { ClientMeta, FormSchema } from '../shared/contracts';
export type { ClientMeta } from '../shared/contracts';
export const firstTouchKey = 'cff_ft';
/** The form's privacy settings, and the visitor's consent as the site reports it. */
export interface TrackingOptions { enabled?: boolean; consentRequired?: boolean; consentGranted?: boolean; days?: number; respectDnt?: boolean }
interface FirstTouch extends ClientMeta { expiresAt: number }
function permitted(options: TrackingOptions): boolean {
  const gpc = ( globalThis.navigator as Navigator & { globalPrivacyControl?: boolean } )?.globalPrivacyControl === true;
  return !!options.enabled && !gpc && !(options.consentRequired && !options.consentGranted) && !(options.respectDnt !== false && globalThis.navigator?.doNotTrack === '1');
}
const utmKeys = ['source', 'medium', 'campaign', 'term', 'content'] as const;
const clickKeys = ['gclid', 'fbclid', 'msclkid', 'ttclid'] as const;
const queryKey = /^[a-zA-Z][a-zA-Z0-9_]{0,63}$/;

/** URL query keys the form itself uses (hidden fields and conditions). */
export function urlSourceKeys(schema: FormSchema): string[] {
  const keys = new Set<string>();
  const visit = (condition: unknown): void => {
    if (!condition || typeof condition !== 'object') return;
    const group = condition as { all?: unknown[]; any?: unknown[] };
    if (Array.isArray(group.all)) { group.all.forEach(visit); return; }
    if (Array.isArray(group.any)) { group.any.forEach(visit); return; }
    const predicate = condition as { source?: string; field?: unknown };
    if ((predicate.source ?? 'answer') === 'url' && typeof predicate.field === 'string' && queryKey.test(predicate.field)) keys.add(predicate.field);
  };
  for (const step of schema.steps) {
    if (step.type === 'hidden' && step.settings?.source === 'url') {
      const key = step.settings.sourceKey || step.key;
      if (queryKey.test(key)) keys.add(key);
    }
    if (step.showIf) visit(step.showIf);
    for (const rule of [...(step.logic ?? []), ...(step.options ?? []).flatMap(option => option.logic ?? [])]) visit(rule.if);
  }
  for (const outcome of schema.outcomes ?? []) visit(outcome.if);
  return [...keys].slice(0, 100);
}

/** What the form's own hidden fields read from the page metadata, and nothing else. */
function ownMeta(schema: FormSchema, meta: ClientMeta): ClientMeta {
  const own: ClientMeta = {};
  const plain = { page_url: 'pageUrl', page_title: 'pageTitle', referrer: 'referrer', locale: 'locale', timezone: 'timezone' } as const;
  for (const step of schema.steps) {
    if (step.type !== 'hidden' || step.settings?.source !== 'meta') continue;
    const key = step.settings.sourceKey || step.key;
    const utm = utmKeys.find(name => key === `utm_${name}`), click = clickKeys.find(name => name === key);
    if (utm && meta.utm?.[utm]) own.utm = { ...own.utm, [utm]: meta.utm[utm] };
    else if (click && meta.clickIds?.[click]) own.clickIds = { ...own.clickIds, [click]: meta.clickIds[click] };
    else if (key in plain) { const name = plain[key as keyof typeof plain]; own[name] = meta[name]!; }
  }
  return own;
}
function trackedUrlParams(keys: readonly string[]): NonNullable<ClientMeta['urlParams']> {
  const query = new URLSearchParams(globalThis.location?.search ?? '');
  const values: Record<string, string> = {};
  for (const key of keys.slice(0, 100)) {
    if (!queryKey.test(key)) continue;
    const value = query.get(key);
    if (value !== null && value.length <= 1000) values[key] = value;
  }
  return values;
}
export function safePageUrl(raw: string): string {
  try { const url = new URL(raw); if (!['http:', 'https:'].includes(url.protocol)) return ''; return `${url.origin}${url.pathname}`.slice(0, 2000); } catch { return ''; }
}
export function captureFirstTouch(options: TrackingOptions = {}, storage = safeLocalStorage(), environment = { href: globalThis.location?.href ?? '', referrer: globalThis.document?.referrer ?? '' }, now = Date.now()): ClientMeta {
  // The visitor's refusal clears what the browser remembers. One form's switch does not: other forms use it too.
  if (!permitted(options)) { if (options.enabled) clearFirstTouch(storage); return {}; }
  try {
    const saved: unknown = JSON.parse(storage?.getItem(firstTouchKey) ?? 'null');
    if (saved && typeof saved === 'object' && Number((saved as FirstTouch).expiresAt) > now && Number((saved as FirstTouch).expiresAt) <= now + 90 * 86400000) return project(saved as FirstTouch);
  } catch { /* Disabled or invalid storage. */ }
  const touch = currentTouch(environment);
  if (!touch) return {};
  try { storage?.setItem(firstTouchKey, JSON.stringify({ ...touch, expiresAt: now + Math.min(90, Math.max(1, Number.isFinite(options.days) ? options.days! : 30)) * 86400000 })); } catch { /* Storage disabled. */ }
  return touch;
}
function currentTouch(environment: { href: string; referrer: string }): ClientMeta | null {
  let url: URL;
  try { url = new URL(environment.href || 'https://localhost/'); } catch { return null; }
  if (!['http:', 'https:'].includes(url.protocol)) return null;
  const utm: NonNullable<ClientMeta['utm']> = {}; const clickIds: NonNullable<ClientMeta['clickIds']> = {};
  for (const key of utmKeys) { const value = url.searchParams.get(`utm_${key}`); if (value) utm[key] = value.slice(0, 255); }
  for (const key of clickKeys) { const value = url.searchParams.get(key); if (value) clickIds[key] = value.slice(0, 255); }
  return { landingPage: safePageUrl(environment.href), landingReferrer: safePageUrl(environment.referrer), utm, clickIds };
}
/** Only known values from storage, which any script on the page can write. */
function project(touch: FirstTouch): ClientMeta {
  const utm: NonNullable<ClientMeta['utm']> = {}; const clickIds: NonNullable<ClientMeta['clickIds']> = {};
  for (const key of utmKeys) if (typeof touch.utm?.[key] === 'string') utm[key] = touch.utm[key]!.slice(0, 255);
  for (const key of clickKeys) if (typeof touch.clickIds?.[key] === 'string') clickIds[key] = touch.clickIds[key]!.slice(0, 255);
  return { landingPage: safePageUrl(touch.landingPage ?? ''), landingReferrer: safePageUrl(touch.landingReferrer ?? ''), utm, clickIds };
}
/** Whole parameters of the page address, up to what the server accepts; it drops the sensitive ones. */
function pageQuery(): string {
  const query = (globalThis.location?.search ?? '').slice(1);
  return query.length > 2000 ? query.slice(0, Math.max(0, query.lastIndexOf('&', 2000))) : query;
}
export function collectMeta(options: TrackingOptions = {}, schema?: FormSchema): ClientMeta {
  const allowed = permitted(options);
  const environment = { href: globalThis.location?.href ?? '', referrer: globalThis.document?.referrer ?? '' };
  const meta: ClientMeta = {
    ...currentTouch(environment), ...captureFirstTouch(options),
    pageTitle: globalThis.document?.title?.slice(0, 500) ?? '', pageUrl: safePageUrl(environment.href), referrer: safePageUrl(environment.referrer),
    locale: globalThis.navigator?.language?.slice(0, 32) ?? '', timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  };
  // Hidden fields and conditions always get their value, whatever may be stored about the visitor.
  const urlParams = schema ? trackedUrlParams(urlSourceKeys(schema)) : {};
  return {
    ...(allowed ? { ...meta, query: pageQuery(), screen: globalThis.screen ? `${screen.width}x${screen.height}` : '', ...(options.consentRequired ? { consentGranted: true } : {}) } : schema ? ownMeta(schema, meta) : {}),
    ...(Object.keys(urlParams).length ? { urlParams } : {}),
  };
}
export function clearFirstTouch(storage = safeLocalStorage()): void { try { storage?.removeItem(firstTouchKey); } catch { /* Storage disabled. */ } }
declare global { interface Window { cffTracking?: TrackingOptions } }
if (typeof window !== 'undefined' && window.cffTracking?.enabled) captureFirstTouch(window.cffTracking);
