/** @jsxImportSource preact */
import { render, type ComponentType } from 'preact';
import css from './styles.css?inline';
import { ApiClient } from './api';
import { Chat, focusActive } from './chat';
import { RuntimeController } from './controller';
import { registerField } from './registry';
import { buttonTextColor, safeColor, safeFont, scopedAppearanceCss } from './appearance';
import { phrases } from './i18n';
import { googleFont, systemFont, type GoogleFont } from '../shared/fonts';
import { acquireGoogleFont } from './fonts';
import type { AnswerMap, FieldProps, PublicForm, RuntimeOptions } from './types';
import { captchaToken } from './captcha';
import { frontendApi, type Frontend } from './frontend';
import { safeLink } from './content';
import { onPageChange, showsHere } from '../shared/pages';
export type { RuntimeOptions, FieldProps, PublicForm } from './types';
export { registerField } from './registry';
export type { Frontend, FrontendApi, FrontendContext, FrontendState } from './frontend';

export interface RuntimeHandle {
  unmount(): void;
  /** Preview only: restyle the running form without restarting its conversation. */
  setAppearance(appearance: Appearance): void;
  prefill(answers: AnswerMap): void;
  getState(): ReturnType<typeof previewState>;
  jumpToStep(id: string): boolean;
  open(): void;
}
type Appearance = NonNullable<PublicForm['form']['appearance']>;
type ThemeColor = 'primary' | 'botBubbleBackground' | 'userBubbleBackground' | 'textColor' | 'headerBackground' | 'headerText' | 'chatBackground' | 'userTextColor';
const classicDefaults: Record<ThemeColor, string | undefined> = { primary: undefined, botBubbleBackground: undefined, userBubbleBackground: undefined, textColor: undefined, headerBackground: '#ffffff', headerText: '#171717', chatBackground: '#ffffff', userTextColor: '#171717' };
const messagingDefaults: Record<ThemeColor, string> = { primary: '#3390ec', botBubbleBackground: '#ffffff', userBubbleBackground: '#e1fec6', textColor: '#000000', headerBackground: '#ffffff', headerText: '#000000', chatBackground: '#dbe6ee', userTextColor: '#000000' };
const darkMessagingDefaults: Record<ThemeColor, string> = { primary: '#5eb5f7', botBubbleBackground: '#182533', userBubbleBackground: '#2b5278', textColor: '#f5f5f5', headerBackground: '#17212b', headerText: '#f5f5f5', chatBackground: '#0e1621', userTextColor: '#ffffff' };
let themeFrontend: Frontend | null = null;
/** Hosts rendered by PHP for a theme frontend that has not registered yet. */
const waiting = new Map<HTMLElement, ReturnType<typeof setTimeout>>();
/** How long a theme frontend may take to register before the built-in chat is used instead. */
export const THEME_FRONTEND_TIMEOUT_MS = 4000;

/** A theme replaces the chat UI; forms rendered with data-frontend="theme" (and previews asking for it) use it. */
export function registerFrontend(frontend: Frontend): () => void {
  if (typeof frontend !== 'function') throw new TypeError('A frontend must be a function');
  themeFrontend = frontend;
  for (const [host, timer] of waiting) { clearTimeout(timer); waiting.delete(host); mountHost(host); }
  return () => { if (themeFrontend === frontend) themeFrontend = null; };
}
const mounted = new Map<HTMLElement, { handle: RuntimeHandle; id: number; controller: RuntimeController }>();
let overlayCounter = 0;
function previewState(controller: RuntimeController) {
  return { phase: controller.state.phase, visited: [...(controller.state.path?.visited ?? [])], currentStepId: controller.state.activeId, variables: { ...controller.state.path?.variables }, progress: controller.state.path?.progress ?? 0, errors: [...(controller.state.path?.errors ?? [])] };
}

function isLauncherMode(config: RuntimeOptions): boolean { return config.mode === 'launcher' || config.mode === 'popup'; }

export function mountRuntime(host: HTMLElement, options: RuntimeOptions = {}): RuntimeHandle {
  mounted.get(host)?.handle.unmount();
  const id = options.form?.form.id ?? options.formId ?? Number(host.dataset.formId);
  if (!Number.isSafeInteger(id) || id <= 0) throw new TypeError('Invalid form ID');
  if (options.preview && !options.form) throw new TypeError('Preview requires a public form envelope');
  if (options.mode && !['inline', 'fullpage', 'launcher', 'popup'].includes(options.mode)) throw new TypeError('Unsupported display mode');
  const restUrl = options.restUrl ?? host.dataset.restUrl;
  if (!options.preview && !restUrl) throw new TypeError('Missing REST endpoint');
  const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  host.querySelector('[data-cff-loading]')?.remove();
  // A launcher's server-rendered placeholder (light DOM, hidden by the shadow root) and its
  // temporary fixed position give way to the runtime's own styles.
  const floating = (options.mode ?? host.dataset.mode) === 'launcher' || (options.mode ?? host.dataset.mode) === 'popup';
  // A keyboard visitor may be on the placeholder when it goes: the toggle takes focus over.
  const placeholder = host.querySelector('[data-cff-placeholder]');
  const placeholderFocused = !!placeholder && document.activeElement === placeholder;
  if (floating) { placeholder?.remove(); for (const property of ['position', 'bottom', 'left', 'right', 'width', 'height', 'z-index']) host.style.removeProperty(property); }
  // Extra space below the launcher or pop-up button (cookie bars), from the form or the embed.
  const bottomOffset = Number(host.dataset.bottomOffset);
  if (floating && Number.isFinite(bottomOffset) && bottomOffset > 0) host.style.setProperty('--cff-bottom-offset', `${Math.min(400, Math.round(bottomOffset))}px`);
  const style = document.createElement('style'); style.textContent = css;
  const customization = document.createElement('style');
  const root = document.createElement('div'); shadow.replaceChildren(style, customization, root);
  // A theme stylesheet (chatflow/frontend.css) goes inside the shadow root, after the built-in styles.
  const themeStyleUrl = options.themeStyle ?? host.dataset.themeStyle ?? '';
  const themeStyle = themeStyleUrl ? safeLink(themeStyleUrl) : null;
  if (themeStyle && /^https?:/.test(themeStyle)) { const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = themeStyle; shadow.insertBefore(link, root); }
  const config: RuntimeOptions = { ...options, formId: id, locale: options.locale ?? host.dataset.locale ?? document.documentElement.lang ?? 'en', mode: options.mode ?? (['fullpage', 'launcher', 'popup'].includes(host.dataset.mode ?? '') ? host.dataset.mode as 'fullpage' | 'launcher' | 'popup' : 'inline') };
  const conversation = config.mode === 'inline' && host.dataset.presentation === 'conversation';
  if (conversation) root.className = 'inline-conversation';
  const captchaRoot = document.createElement('div'); captchaRoot.className = 'captcha';
  // The widget lives in the page itself, where its script can find it. The conversation shows it through a slot
  // while submitting; this one, below the chat, serves a theme's own frontend.
  const captchaSlot = document.createElement('slot'); captchaSlot.name = 'cff-captcha'; captchaRoot.append(captchaSlot);
  const captchaWidget = document.createElement('div'); captchaWidget.slot = captchaSlot.name; host.append(captchaWidget);
  config.captcha ??= config => captchaToken(config, captchaWidget);
  const api = options.preview ? null : new ApiClient(restUrl!);
  const createController = (options: RuntimeOptions) => new RuntimeController(options, api, undefined, (name, detail) => host.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true })));
  let controller = createController(config);
  let selectedFont: GoogleFont | undefined;
  let releaseFont: () => void = () => {};
  const appearance = (beforeOpen = false) => {
    // Before a lazy launcher first opens, style its button from the embedded form when there is one.
    const value = (controller.state.form ?? config.form)?.form.appearance;
    if (!value || conversation) return;
    // Fonts wait until the chat initialises, so a closed launcher never contacts Google Fonts.
    const font = value.inheritFont || beforeOpen ? undefined : googleFont(value.googleFont);
    if (font !== selectedFont) { releaseFont(); selectedFont = font; releaseFont = font ? acquireGoogleFont(host.ownerDocument, font) : () => {}; }
    // Messaging style has its own defaults; explicit theme colours always win.
    const dark = value.theme === 'dark' || (value.theme === 'auto' && globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches);
    const base = value.style === 'messaging' ? (dark ? darkMessagingDefaults : messagingDefaults) : classicDefaults;
    // A palette is a set of light colours: when "auto" follows a dark device, Messaging uses its dark
    // surfaces and keeps only the palette's accent, rather than staying light.
    const followsDarkDevice = value.theme === 'auto' && dark && value.style === 'messaging';
    const color = (key: keyof typeof base) => (followsDarkDevice && key !== 'primary' ? undefined : safeColor(value[key])) ?? base[key];
    // Text on the accent (buttons, selected chips, the launcher) is black or white, whichever reads
    // better on the accent actually shown. Classic dark keeps a brand colour; without one it is light grey.
    const brand = safeColor(value.primary);
    const accent = color('primary') ?? (dark && value.style !== 'messaging' ? '#e5e5e5' : '#171717');
    // The launcher button: the brand colour when one is set, else the style's own.
    const toggle = value.style === 'messaging' ? color('primary')! : brand ?? '#171717';
    // Keep explicit bubble colours. Classic's default outgoing bubble uses the action colour.
    const reply = safeColor(value.userBubbleBackground);
    const entries = { '--cff-reply-bg': reply, '--cff-reply-ink': reply ? safeColor(value.userTextColor) ?? buttonTextColor(reply) : undefined, '--cff-button-text': buttonTextColor(accent), '--cff-toggle-bg': toggle, '--cff-toggle-text': buttonTextColor(toggle), '--cff-brand': value.style !== 'messaging' ? brand : undefined, '--cff-primary': color('primary'), '--cff-bubble-bot-bg': color('botBubbleBackground'), '--cff-user-bg': color('userBubbleBackground'), '--cff-text': color('textColor'), '--cff-header-bg': color('headerBackground'), '--cff-header-text': color('headerText'), '--cff-chat-bg': color('chatBackground'), '--cff-user-text': color('userTextColor'), '--cff-font': value.inheritFont ? 'inherit' : (font ? `"${font}", ${safeFont(value.font) ?? systemFont}` : safeFont(value.font)), '--cff-radius': Number.isFinite(value.radius) ? `${Math.max(0, Math.min(128, value.radius!))}px` : undefined, '--cff-width': Number.isFinite(value.width) ? `${Math.max(280, Math.min(2000, value.width!))}px` : undefined };
    for (const [key, val] of Object.entries(entries)) { if (val) root.style.setProperty(key, val); else root.style.removeProperty(key); }
    root.querySelector('.chat')?.classList.toggle('dark', Boolean(dark));
    if (value.style === 'messaging') root.dataset.style = 'messaging'; else delete root.dataset.style;
    customization.textContent = scopedAppearanceCss(value.customCss);
  };
  const restyle = () => appearance();
  let unsubscribe = controller.subscribe(restyle);
  if (isLauncherMode(config)) appearance(true);
  const colorScheme = globalThis.matchMedia?.('(prefers-color-scheme: dark)'); colorScheme?.addEventListener('change', restyle);
  const connection = () => controller.setOffline(navigator.onLine === false);
  const externalChange = (event: StorageEvent) => { if (event.key?.startsWith(`cff:session:${controller.options.formId}:`)) controller.markConflict(); };
  if (!options.preview) { window.addEventListener('online', connection); window.addEventListener('offline', connection); window.addEventListener('storage', externalChange); }
  const isPopup = config.mode === 'popup';
  const isLauncher = config.mode === 'launcher' || isPopup;
  const overlayId = `cff-overlay-${++overlayCounter}`;
  let autoOpened = false;
  let autoTimer: ReturnType<typeof setTimeout> | null = null;
  let stopFollowing: (() => void) | null = null;
  let scrollHandler: (() => void) | null = null;
  let viewportHandler: (() => void) | null = null;
  let openTrigger: ((event: MouseEvent) => void) | null = null;
  let keyHandler: ((event: KeyboardEvent) => void) | null = null;
  let chatRoot = root;
  let toggle: HTMLButtonElement | null = null;
  let panel: HTMLDivElement | null = null;
  let initialized = false;
  let viewReported = false;
  const initialize = () => {
    if (initialized) return;
    initialized = true;
    connection();
    const current = controller;
    // The controller also initializes itself on Retry. Watch until a schema actually arrives.
    const stop = current.subscribe(() => {
      const source = current.state.form;
      if (!source) return;
      stop();
      if (source.form.purpose) {
        showRoute(source);
        trackView();
      }
    });
    void current.initialize().then(() => {
      if (mounted.get(host)?.controller !== current) return;
      appearance();
      trackView();
    });
  };
  const trackView = () => {
    if (options.preview || viewReported || !api || host.hidden || controller.state.phase === 'error') return;
    const version = controller.state.form?.form.version;
    if (!version) return;
    viewReported = true;
    // Analytics is non-blocking and never sends session credentials, answers or visitor metadata.
    void api.view(controller.state.form!.form.id, version).catch(() => undefined);
  };
  const label = phrases(config.locale, { ...config.phrases, ...(config.form?.form.phrases as Record<string, string> | undefined) });
  let returnFocus: HTMLElement | null = null;
  const showsNow = () => Boolean(options.preview) || showsHere(host);
  // Auto-open (timer/scroll) shows the panel without taking focus from what the visitor is doing.
  const setOpen = (value: boolean, moveFocus = true) => {
    if (!toggle || !panel || value === !panel.hidden) return;
    if (value && moveFocus) {
      const focused = document.activeElement;
      returnFocus = focused instanceof HTMLElement && focused !== document.body && focused !== host ? focused : null;
    }
    if (!value && !panel.hidden) controller.close();
    // Opened from the site's own button, a chat also shows on a page its "Show on" list leaves out, until it closes.
    host.hidden = !value && !showsNow();
    panel.hidden = !value;
    if (isPopup) {
      const backdrop = root.querySelector<HTMLElement>('.popup-backdrop');
      if (backdrop) backdrop.hidden = !value;
    }
    if (value) autoOpened = true;
    // Open, the panel's own close button takes over; the launcher button only opens.
    toggle.hidden = value;
    toggle.setAttribute('aria-expanded', String(value));
    if (value) {
      initialize();
      if (moveFocus) {
        panel.focus({ preventScroll: true });
        focusActive(panel.querySelector('.active'), controller.activeStep?.type);
      }
    } else {
      const focused = document.activeElement;
      if (!focused || focused === document.body || focused === host) (returnFocus?.isConnected ? returnFocus : toggle).focus({ preventScroll: true });
      returnFocus = null;
    }
  };
  if (isLauncher) {
    const wrapper = document.createElement('div');
    wrapper.className = isPopup ? 'launcher-root popup-root' : 'launcher-root';
    if (host.dataset.position === 'left') wrapper.classList.add('is-left');
    toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'launcher-toggle';
    toggle.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 3 6.2L4.2 22l4.5-2.2c1 .3 2.1.5 3.3.5 5.5 0 10-3.9 10-8.6S17.5 3 12 3z"/></svg>';
    const toggleLabel = document.createElement('span'); toggleLabel.className = 'sr-only'; toggleLabel.textContent = label('openChat'); toggle.append(toggleLabel);
    toggle.setAttribute('aria-controls', overlayId);
    toggle.setAttribute('aria-expanded', 'false');
    panel = document.createElement('div');
    panel.className = 'launcher-panel';
    panel.id = overlayId;
    panel.role = 'dialog';
    panel.setAttribute('aria-label', label('formDialog'));
    if (isPopup) panel.setAttribute('aria-modal', 'true');
    panel.tabIndex = -1;
    panel.hidden = true;
    if (isPopup) {
      const backdrop = document.createElement('div');
      backdrop.className = 'popup-backdrop';
      backdrop.hidden = true;
      backdrop.addEventListener('click', () => setOpen(false));
      wrapper.append(backdrop);
    }
    wrapper.append(panel, toggle);
    root.append(wrapper);
    chatRoot = document.createElement('div');
    panel.append(chatRoot, captchaRoot);
    // The spam check is not ours to focus (Cloudflare's frame), so it counts as its slot, once it has something in it.
    const focusable = () => [...panel!.querySelectorAll<HTMLElement>('button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),a[href],slot')].filter(item => (item instanceof HTMLSlotElement ? item.assignedElements()[0]?.hasChildNodes() : item.tabIndex >= 0) && !item.closest('.honeypot,[hidden],[aria-hidden="true"]'));
    // Catches the focus leaving a check at the end of the pop-up: its frame sends no key events.
    const guard = document.createElement('span');
    let steppingBack = false;
    if (isPopup) {
      guard.tabIndex = 0;
      guard.addEventListener('focus', () => { if (!steppingBack) focusable()[0]?.focus(); });
      panel.append(guard);
    }
    toggle.addEventListener('click', () => setOpen(panel!.hidden));
    if (placeholderFocused) toggle.focus();
    // Listen on the document so Escape and the popup's Tab trap still work after the focused
    // control unmounts (focus falls back to <body>, outside the shadow tree).
    const onKey = (event: KeyboardEvent) => {
      if (!panel || panel.hidden || event.isComposing || event.keyCode === 229 || event.defaultPrevented) return;
      const inside = event.composedPath().includes(panel);
      if (event.key === 'Escape' && (inside || isPopup)) {
        event.preventDefault();
        setOpen(false);
      }
      // Inside the spam check the browser moves the focus itself.
      if (isPopup && event.key === 'Tab' && !event.composedPath().includes(captchaWidget)) {
        const items = focusable();
        const first = items[0], last = items.at(-1);
        const active = shadow.activeElement;
        if (!first || !last) { event.preventDefault(); panel.focus(); }
        else if (event.shiftKey && (panel.contains(active) ? active === first || active === panel : true)) {
          // Only the browser can step back into the check, so start from just behind it.
          if (last instanceof HTMLSlotElement) { steppingBack = true; guard.focus(); steppingBack = false; }
          else { event.preventDefault(); last.focus(); }
        }
        else if (!event.shiftKey && (active === last || !panel.contains(active))) { event.preventDefault(); first.focus(); }
      }
    };
    root.addEventListener('keydown', onKey);
    keyHandler = event => { if (!event.composedPath().includes(root)) onKey(event); };
    document.addEventListener('keydown', keyHandler);
  }
  if (!isLauncher) root.after(captchaRoot);
  const close = () => { if (isLauncher) setOpen(false); else if (!options.preview) { controller.close(); host.hidden = true; } };
  const wantsTheme = (options.frontend ?? (host.dataset.frontend === 'theme' ? 'theme' : 'default')) === 'theme';
  let cleanupFrontend: (() => void) | void = undefined;
  // Preserve the launcher, focus trap and host. Only the conversation and its session change.
  const showRoute = (source: PublicForm, selected?: string) => {
    if (typeof cleanupFrontend === 'function') { cleanupFrontend(); cleanupFrontend = undefined; }
    const current = controller;
    const change = (form: PublicForm, label?: string) => {
      if (mounted.get(host)?.controller !== current || (selected && !current.canChangePurpose)) return;
      current.close();
      current.dispose();
      const next = { ...config, formId: form.form.id, form, analyticsOptOut: !!current.options.analyticsOptOut };
      if (label && form.runtime) {
        next.locale = form.runtime.locale;
        next.phrases = form.runtime.phrases;
      }
      delete next.context;
      delete next.previewAnswers;
      delete next.prefill;
      controller = createController(next);
      mounted.get(host)!.controller = controller;
      unsubscribe = controller.subscribe(restyle);
      initialized = false;
      viewReported = !label;
      if (label) showRoute(source, label);
      initialize();
    };
    const route = { source, change, api: api ?? new ApiClient(restUrl!), preview: !!options.preview, ...(selected ? { selected } : {}) };
    render(<Chat {...(conversation ? { conversationHost: host } : {})} key={selected ? 'destination' : 'opener'} controller={current} route={route} closable={isLauncher} onClose={close} />, chatRoot);
  };
  if (wantsTheme && themeFrontend && !config.form?.form.purpose) {
    try {
      cleanupFrontend = themeFrontend({ api: frontendApi(controller), root: chatRoot, shadowRoot: shadow, host, mode: config.mode ?? 'inline', preview: options.preview === true, close });
    } catch (error) {
      // A broken theme frontend must never leave visitors without a form.
      console.error('ChatFlow: the theme frontend failed; using the built-in chat.', error);
      chatRoot.replaceChildren();
      render(<Chat {...(conversation ? { conversationHost: host } : {})} controller={controller} closable={isLauncher} onClose={close} />, chatRoot);
    }
  } else render(<Chat {...(conversation ? { conversationHost: host } : {})} controller={controller} closable={isLauncher} onClose={close} />, chatRoot);
  const handle: RuntimeHandle = {
    unmount: () => { if (autoTimer) clearTimeout(autoTimer); stopFollowing?.(); if (scrollHandler) window.removeEventListener('scroll', scrollHandler); if (viewportHandler) for (const event of ['resize', 'scroll']) globalThis.visualViewport?.removeEventListener(event, viewportHandler); if (openTrigger) document.removeEventListener('click', openTrigger); if (keyHandler) document.removeEventListener('keydown', keyHandler); unsubscribe(); releaseFont(); colorScheme?.removeEventListener('change', restyle); controller.dispose(); if (typeof cleanupFrontend === 'function') { try { cleanupFrontend(); } catch { /* Theme cleanup errors must not block unmount. */ } } render(null, chatRoot); shadow.replaceChildren(); captchaWidget.remove(); window.removeEventListener('online', connection); window.removeEventListener('offline', connection); window.removeEventListener('storage', externalChange); mounted.delete(host); },
    prefill: answers => controller.prefillAnswers(answers),
    getState: () => previewState(controller),
    jumpToStep: id => controller.jumpToStep(id),
    setAppearance: next => { if (options.preview) controller.setAppearance(next); },
    open: () => {
      if (isLauncher) { setOpen(true); return; }
      host.hidden = false;
      initialize();
      host.scrollIntoView?.({ behavior: globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      (host.shadowRoot?.querySelector<HTMLElement>('.active input:not([type=hidden]),.active textarea,.active select,.active button') ?? host.shadowRoot?.querySelector<HTMLElement>('.chat'))?.focus({ preventScroll: true });
    },
  };
  mounted.set(host, { handle, id, controller });
  if (isLauncher && !options.preview) {
    // Size the panel to the visible area, which an on-screen keyboard shrinks (100dvh does not everywhere).
    const viewport = globalThis.visualViewport;
    if (viewport) {
      viewportHandler = () => {
        host.style.setProperty('--cff-vvh', `${Math.round(viewport.height)}px`);
        host.style.setProperty('--cff-covered', `${Math.max(0, Math.round(innerHeight - viewport.height - viewport.offsetTop))}px`);
      };
      viewportHandler();
      viewport.addEventListener('resize', viewportHandler);
      viewport.addEventListener('scroll', viewportHandler);
    }
    // Same-page controls such as <button data-cff-open="123"> open this launcher or popup.
    openTrigger = event => {
      const trigger = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-cff-open]') : null;
      if (trigger?.dataset.cffOpen === String(id)) { event.preventDefault(); setOpen(true); }
    };
    document.addEventListener('click', openTrigger);
    const seconds = host.dataset.autoOpen;
    const startTimer = () => {
      if (seconds === undefined || !/^\d+$/.test(seconds)) return;
      // Counted from page load, or from when the visitor came to a page the chat shows on: the
      // runtime itself may load later (see loader.js).
      const since = (globalThis.performance?.now() ?? 0) - Number(host.dataset.shownAt ?? 0);
      if (autoTimer) clearTimeout(autoTimer);
      autoTimer = setTimeout(() => { if (!autoOpened && !host.hidden) setOpen(true, false); }, Math.max(0, Math.min(3600, Number(seconds)) * 1000 - since));
    };
    if (host.dataset.showOn) {
      host.hidden = !showsNow();
      stopFollowing = onPageChange(() => {
        const shows = showsNow();
        if (!shows) setOpen(false);
        if (host.hidden === !shows) return;
        host.hidden = !shows;
        if (shows) { host.dataset.shownAt = String(performance.now()); startTimer(); }
      });
    }
    startTimer();
    const percent = host.dataset.scrollPercent;
    if (percent !== undefined && percent !== '' && /^\d+$/.test(percent)) {
      scrollHandler = () => {
        const total = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        if (!autoOpened && !host.hidden && total > 0 && window.scrollY / total * 100 >= Number(percent)) {
          setOpen(true, false);
          if (scrollHandler) window.removeEventListener('scroll', scrollHandler);
        }
      };
      window.addEventListener('scroll', scrollHandler, { passive: true });
    }
  }
  if (!isLauncher) initialize();
  return handle;
}

declare global {
  interface Window {
    ChatFlow: { open(formId: string | number): boolean; prefill(answers: AnswerMap, formId?: string | number): void; registerField(type: string, renderer: ComponentType<FieldProps>): () => void; registerFrontend(frontend: Frontend): () => void; optOutAnalytics(optOut?: boolean): void };
  }
}

function mountHost(host: HTMLElement, frontend?: 'default'): void {
  const config: RuntimeOptions = frontend ? { frontend } : {};
  const inline = host.querySelector<HTMLScriptElement>('script[type="application/json"][data-cff-schema]');
  if (inline) { try { config.form = JSON.parse(inline.textContent ?? '') as NonNullable<RuntimeOptions['form']>; } catch { /* Fetch public schema instead. */ } }
  if (host.dataset.phrases) { try { config.phrases = JSON.parse(host.dataset.phrases) as Record<string, string>; } catch { /* Built-in phrases. */ } }
  try { mountRuntime(host, config); } catch { host.textContent = 'ChatFlow: configuration error'; }
}

export function autoMount(root: Pick<Document, 'querySelectorAll'> = document): void {
  for (const host of root.querySelectorAll<HTMLElement>('cff-chat[data-form-id]')) {
    if (mounted.has(host) || waiting.has(host)) continue;
    // The theme's frontend script loads after the runtime; wait for it to register, then fall back.
    if (host.dataset.frontend === 'theme' && !themeFrontend) {
      waiting.set(host, setTimeout(() => { waiting.delete(host); mountHost(host, 'default'); }, THEME_FRONTEND_TIMEOUT_MS));
      continue;
    }
    mountHost(host);
  }
}
if (typeof window !== 'undefined') {
  window.ChatFlow = {
    optOutAnalytics(optOut = true) { try { localStorage.setItem('cff_analytics_optout', optOut ? '1' : '0'); } catch { /* Storage may be disabled. */ } for (const { controller } of mounted.values()) controller.options.analyticsOptOut = optOut; },
    open: id => {
      autoMount(); const host = [...mounted.keys()].find(h => mounted.get(h)?.id === Number(id));
      if (!host) return false;
      mounted.get(host)!.handle.open(); return true;
    },
    prefill: (answers, id) => { for (const { handle, id: formId } of mounted.values()) if (id === undefined || Number(id) === formId) handle.prefill(answers); },
    registerField,
    registerFrontend,
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => autoMount(), { once: true }); else autoMount();
}
