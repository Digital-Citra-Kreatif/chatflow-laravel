/** @jsxImportSource preact */
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { appearanceDefaults } from '../shared/appearanceDefaults';
import { interpolate } from '../shared/logic';
import { RuntimeController } from './controller';
import { answerLabel, interpolateLink, interpolateMarkdown, Markdown, markdownText, reactions, safeLink } from './content';
import { Purpose, type PurposeRoute } from './Purpose';
import { FieldInput } from './inputs';
import { isWhatsapp } from '../shared/whatsapp';
import { isOpen } from '../shared/hours';
import { safeColor } from './appearance';
import { formLocale, phrases } from './i18n';
import type { Step } from './types';

export function typingDelay(length: number, speed: 'off' | 'fast' | 'normal' | 'slow' = 'normal', reduced = false): number {
  if (reduced || speed === 'off') return 0;
  return Math.min(1200, Math.max(400, length * (speed === 'fast' ? 10 : speed === 'slow' ? 30 : 20)));
}

/** A new step must not inherit the previous step's completed typing animation. */
export function revealedMessageCount(reveal: { stepId: string | null; count: number }, activeId: string | null): number {
  return reveal.stepId === activeId ? reveal.count : 0;
}

const contactIcons = {
  whatsapp: 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z',
  chat: 'M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 3 6.2L4.2 22l4.5-2.2c1 .3 2.1.5 3.3.5 5.5 0 10-3.9 10-8.6S17.5 3 12 3z',
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z',
  email: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.3V17h16V7.3zM5.2 7l6.8 4.2L18.8 7z',
} as const;
/** "auto" (or unset) picks the icon from the link: WhatsApp, phone (tel:), email (mailto:) or chat. */
export function contactIconFor(url: string, icon?: 'auto' | 'whatsapp' | 'chat' | 'phone' | 'email' | 'none'): keyof typeof contactIcons | 'none' {
  if (icon && icon !== 'auto') return icon;
  return isWhatsapp(url) ? 'whatsapp' : url.startsWith('tel:') ? 'phone' : url.startsWith('mailto:') ? 'email' : 'chat';
}

/** A statement shows a button only when the builder asks to wait (autoContinue: false); otherwise it continues by itself. */
export function waitsForButton(step: Pick<Step, 'type' | 'settings'>): boolean {
  return step.type !== 'statement' || step.settings?.autoContinue === false;
}

/** Focus the step's primary control: the text input over a phone country select, and the submit button over a summary's Edit links. */
export function focusActive(root: HTMLElement | null, type?: Step['type']): void {
  if (!root) return;
  const target = !type || type === 'summary' || type === 'statement'
    ? root.querySelector<HTMLElement>(':scope > button:not(.link-button)')
    : root.querySelector<HTMLElement>('input:not([type=hidden]):not([type=file]),textarea') ?? root.querySelector<HTMLElement>('select,input[type=file],button:not(.link-button)');
  (target ?? root.querySelector<HTMLElement>('button'))?.focus({ preventScroll: true });
}

export function Chat({ controller, conversationHost, route, onClose, closable = false }: { conversationHost?: HTMLElement; route?: PurposeRoute; controller: RuntimeController; onClose?: () => void; closable?: boolean }) {
  const [, rerender] = useState(0);
  const [reveal, setReveal] = useState<{ stepId: string | null; count: number }>({ stepId: null, count: 0 });
  const [endingCount, setEndingCount] = useState(0);
  // Filenames are local display text only. Never persist them with the answers.
  const filenames = useRef(new Map<string, string>());
  const [honeypot, setHoneypot] = useState('');
  // After the last question: "off" (default) submits automatically, "button" asks for
  // one click, "show" lists the answers first.
  const [autoSubmitted, setAutoSubmitted] = useState(false);
  const [magicStatus, setMagicStatus] = useState('');
  const [clock, setClock] = useState(() => Date.now());
  const [reduced, setReduced] = useState(globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
  const engaged = useRef(false);
  const active = useRef<HTMLDivElement>(null);
  const [confirmingRestart, setConfirmingRestart] = useState(false);
  const confirmRef = useRef<HTMLElement>(null);
  const askRestartRef = useRef<HTMLButtonElement>(null);
  const restartTrigger = useRef<HTMLElement | null>(null);
  /** Leave the confirmation (Cancel, or Escape) for the button that opened it. */
  const keepAnswers = () => { setConfirmingRestart(false); (restartTrigger.current ?? askRestartRef.current)?.focus({ preventScroll: true }); };
  useLayoutEffect(() => {
    const box = confirmRef.current;
    if (!confirmingRestart || !box) return;
    if (!conversationHost) box.scrollIntoView?.({ block: 'nearest' });
    box.querySelector('button')?.focus({ preventScroll: true });
  }, [confirmingRestart]);
  const last = useRef<HTMLDivElement>(null);
  const ending = useRef<HTMLElement>(null);
  const state = controller.state;
  const form = state.form?.form;
  const configured = form?.completion?.review ?? 'off';
  const review = conversationHost && configured === 'off' ? 'button' : configured;
  const locale = formLocale(form?.language, controller.options.locale ?? globalThis.document?.documentElement.lang ?? 'en');
  const phrase = phrases(locale, { ...controller.options.phrases, ...form?.phrases });
  const step = controller.activeStep;
  const messages = step?.messages ?? [];
  const visibleSteps = controller.visibleSteps;
  const shown = visibleSteps[0]?.id === step?.id || reduced ? messages.length : revealedMessageCount(reveal, state.activeId);
  const enabled = shown >= messages.length;
  const interpolateText = (text: string) => interpolate(text, state.answers, controller.meta);
  // Copy rendered as Markdown: substituted answers/metadata stay literal text (no injected links).
  const interpolateRich = (text: string) => interpolateMarkdown(text, state.answers, controller.meta);

  useLayoutEffect(() => controller.subscribe(() => rerender(n => n + 1)), [controller]);
  // Opening hours of the contact button are re-checked every minute while the chat is open.
  const scheduled = Boolean(controller.state.form?.form.schema.bot.contact?.hours?.enabled);
  useEffect(() => { if (!scheduled) return; const timer = setInterval(() => setClock(Date.now()), 60000); return () => clearInterval(timer); }, [scheduled]);
  useEffect(() => {
    const query = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
    const change = () => setReduced(query?.matches ?? false);
    query?.addEventListener('change', change); return () => query?.removeEventListener('change', change);
  }, []);
  useEffect(() => { setReveal({ stepId: state.activeId, count: 0 }); }, [state.activeId]);
  useEffect(() => {
    if (state.phase !== 'ready' || shown >= messages.length) return;
    const stepId = state.activeId;
    const timer = setTimeout(() => setReveal(current => current.stepId === stepId ? { ...current, count: current.count + 1 } : current), typingDelay(messages[shown]?.length ?? 0, form?.schema.bot.typingSpeed, reduced));
    return () => clearTimeout(timer);
  }, [state.activeId, state.phase, shown, messages.length, reduced, form?.schema.bot.typingSpeed]);
  useEffect(() => {
    // A busy chat disables the input, which takes the focus away: give it back afterwards.
    if (!enabled || state.busy || state.phase !== 'ready') return;
    // Do not pull focus into an inline form that is still below the fold; the
    // visitor may be typing elsewhere on the page.
    const node = active.current;
    const root = node?.getRootNode();
    const host = root instanceof ShadowRoot ? root.host as HTMLElement : null;
    const rect = host?.getBoundingClientRect();
    const focused = document.activeElement;
    const inPanel = node?.closest('.launcher-panel');
    const focusIsOurs = focused === host || (!inPanel && (!focused || focused === document.body)) || (inPanel && focused === document.body && engaged.current);
    if (!rect || (focusIsOurs && rect.top < window.innerHeight && rect.bottom > 0)) focusActive(node, step?.type);
    if (step?.type === 'statement' && waitsForButton(step) === false) {
      // Statements flow straight on after their messages, like a chat; a short pause lets the last one be read.
      const timer = setTimeout(() => { void controller.answer(null); }, reduced ? 0 : 600);
      return () => clearTimeout(timer);
    }
  }, [state.activeId, enabled, state.phase, state.busy, state.fieldError, step?.settings?.autoContinue, reduced, controller]);
  useEffect(() => {
    // Leaving the end of the form (Back, Edit) re-arms the automatic submit.
    if (step || state.phase !== 'ready') { if (step) setAutoSubmitted(false); return; }
    if (review !== 'off' || autoSubmitted || state.busy || state.error || state.conflict || state.offline) return;
    setAutoSubmitted(true);
    void controller.submit(honeypot);
  }, [step, state.phase, state.busy, state.error, state.conflict, state.offline, review, autoSubmitted, controller, honeypot]);
  useEffect(() => { if (state.phase === 'done') ending.current?.focus({ preventScroll: true }); }, [state.phase]);
  useEffect(() => { setEndingCount(0); }, [state.completion]);
  useEffect(() => {
    const endingMessages = state.completion?.ending.messages ?? [];
    if (state.phase !== 'done' || endingCount >= endingMessages.length) return;
    const timer = setTimeout(() => setEndingCount(count => count + 1), typingDelay(endingMessages[endingCount]?.length ?? 0, form?.schema.bot.typingSpeed, reduced));
    return () => clearTimeout(timer);
  }, [state.completion, state.phase, endingCount, form?.schema.bot.typingSpeed, reduced]);
  // The visible height of the window: it shrinks when a mobile on-screen keyboard opens.
  const [viewportHeight, setViewportHeight] = useState(() => globalThis.visualViewport?.height ?? globalThis.innerHeight ?? 0);
  useEffect(() => {
    const viewport = globalThis.visualViewport;
    if (!viewport) return;
    const resized = () => setViewportHeight(viewport.height);
    viewport.addEventListener('resize', resized);
    return () => viewport.removeEventListener('resize', resized);
  }, []);
  // Keep the latest prompt above the composer as the host or the input changes height.
  useLayoutEffect(() => {
    const pane = last.current?.parentElement;
    if (!conversationHost || state.phase === 'purpose' || !pane || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => { pane.scrollTop = pane.scrollHeight; });
    observer.observe(pane);
    return () => observer.disconnect();
  }, [conversationHost, state.phase]);
  // A growing reply can push its button below the panel without changing steps.
  useLayoutEffect(() => {
    const field = active.current?.querySelector('textarea');
    const pane = field?.closest<HTMLElement>('.launcher-panel .conversation');
    if (!field || !pane || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      if (field.matches(':focus')) pane.scrollTop = pane.scrollHeight;
    });
    observer.observe(field);
    return () => observer.disconnect();
  }, [state.activeId, enabled]);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!state.retryAt) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [state.retryAt]);
  useEffect(() => {
    const bottom = last.current;
    if (!bottom || bottom.closest('[hidden]')) return;
    const behavior = reduced ? 'auto' : 'smooth';
    // A conversation pane with its own scrollbar (launcher, popup, inline) scrolls to its end.
    const conversation = bottom.closest<HTMLElement>('.conversation');
    if (conversationHost && state.phase === 'purpose') return;
    if (conversation && conversation.scrollHeight > conversation.clientHeight + 1) conversation.scrollTop = conversation.scrollHeight;
    if (conversationHost || conversation?.closest('.launcher-panel')) return;
    engaged.current ||= Object.keys(state.answers).length > 0 || !!state.fieldError || !!state.error || state.phase === 'done';
    // Not on load: an inline form below the fold must not pull the page down to it.
    if (!engaged.current) return;
    // Then what the visitor acts on must be on screen: the active question with its input and
    // Continue, or the newest notice or ending. Full-page and inline forms grow with the page,
    // and a short screen or an on-screen keyboard can cut off the launcher's panel.
    const target = state.phase === 'ready' && !state.error && active.current ? active.current : bottom;
    const rect = target.getBoundingClientRect();
    const visible = globalThis.visualViewport?.height ?? globalThis.innerHeight;
    // Taller than the screen (a long review summary): show its end, where the button is.
    if (rect.height > visible) (target.lastElementChild ?? target).scrollIntoView?.({ behavior, block: 'end' });
    else if (rect.bottom > visible || rect.top < 0) target.scrollIntoView?.({ behavior, block: 'nearest' });
  }, [shown, endingCount, state.activeId, state.error, state.fieldError, state.phase, state.answers, reduced, viewportHeight, confirmingRestart]);
  useEffect(() => {
    const completion = state.completion;
    if (controller.options.preview || state.phase !== 'done' || !completion?.redirectUrl || endingCount < completion.ending.messages.length) return;
    const url = safeLink(completion.redirectUrl);
    if (!url || !/^https?:/.test(url)) return;
    const ending = form?.schema.endings.find(e => e.id === completion.ending.id);
    const timer = setTimeout(() => location.assign(url), Math.min(30000, Math.max(0, ending?.delayMs ?? 0)));
    return () => clearTimeout(timer);
  }, [state.completion, state.phase, controller, form, endingCount]);

  const bot = (text: string, key: string | number) => <div className="bubble bot" key={key}><Markdown text={interpolateRich(text)} /></div>;
  const upload = async (step: Step, file: File) => {
    const result = await controller.upload(step, file);
    if (conversationHost) filenames.current.set(result.uploadId, file.name);
    return result;
  };
  const summary = () => <section className="summary" aria-label={phrase('summary')}><h2>{phrase('summary')}</h2><dl>
    {(state.path?.visited ?? []).map(id => form?.schema.steps.find(s => s.id === id)).filter((s): s is Step => !!s && !['hidden', 'statement', 'summary', 'media', 'calculated'].includes(s.type) && Object.prototype.hasOwnProperty.call(state.answers, s.key)).map(s => <div key={s.id}><dt>{s.label}</dt><dd>{answerLabel(s, state.answers[s.key], phrase, locale)} <button className="link-button" disabled={state.busy} onClick={() => controller.edit(s.id)} aria-label={`${phrase('edit')}: ${s.label}`}>{phrase('edit')}</button></dd></div>)}
  </dl></section>;
  const restartChat = async () => {
    setConfirmingRestart(false);
    const menu = conversationHost && route?.selected;
    await controller.restart(!!menu);
    if (menu && controller.canChangePurpose && !controller.state.error) route.change(route.source);
  };
  const restart = <button disabled={state.busy || state.offline || state.error === 'submissionPending'} onClick={restartChat}>{phrase('startOver')}</button>;
  // The header's Start over asks first once something is answered: one click must not wipe every answer.
  const answered = Object.keys(state.answers).length > 0 && state.phase !== 'done';
  useLayoutEffect(() => {
    if (!conversationHost) return;
    const requestRestart = () => {
      if (state.busy || state.offline || state.error === 'submissionPending' || state.phase === 'purpose') return;
      restartTrigger.current = document.activeElement as HTMLElement | null;
      if (state.phase !== 'done' || route?.selected) setConfirmingRestart(true);
      else void controller.restart();
    };
    conversationHost.addEventListener('cff:restart', requestRestart);
    return () => conversationHost.removeEventListener('cff:restart', requestRestart);
  }, [conversationHost, controller, route]);
  const launcher = controller.options.mode === 'launcher';
  const icon = (path: string) => <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d={path} /></svg>;
  const pencil = (launcher || conversationHost) && icon('M4 20l4-1L20 7l-3-3L5 16l-1 4ZM14 7l3 3');
  const askRestart = <button ref={askRestartRef} title={launcher ? phrase('startOver') : undefined} disabled={state.busy || state.offline || state.error === 'submissionPending'} aria-expanded={answered ? confirmingRestart : undefined}
    onClick={() => (answered ? setConfirmingRestart(true) : void controller.restart())}>{launcher ? <>{icon('M4 5v6h6M4 11a8 8 0 1 1 1 6')}<span className="sr-only">{phrase('startOver')}</span></> : phrase('startOver')}</button>;
  const restartConfirm = confirmingRestart && (answered || conversationHost) && <section ref={confirmRef} className="notice" role="alertdialog" aria-label={phrase('startOver')} aria-describedby="cff-confirm-restart"
    onKeyDown={(event: KeyboardEvent) => { if (event.key === 'Escape' && !event.isComposing && event.keyCode !== 229) { event.preventDefault(); event.stopPropagation(); keepAnswers(); } }}>
    <p id="cff-confirm-restart">{phrase('confirmRestart')}</p>{restart}<button className="link-button" onClick={keepAnswers}>{phrase('cancel')}</button>
  </section>;
  // A refused (rate-limited) request can be retried only after the server's wait: count it down.
  const wait = state.retryAt ? Math.max(0, Math.ceil((state.retryAt - now) / 1000)) : 0;
  const retryLabel = wait >= 60 ? phrase('retryInMinutes').replace('{n}', String(Math.ceil(wait / 60))) : wait > 0 ? phrase('retryInSeconds').replace('{n}', String(wait)) : phrase('retry');
  // Only the message is announced; the countdown on the button would be read out every second.
  const error = state.error && <div className="notice is-error"><p role="alert">{phrase(state.error)}</p>{['expired', 'versionConflict'].includes(state.error) ? restart : !state.conflict && !state.validation && <button disabled={state.busy || state.offline || wait > 0} onClick={() => void controller.retry()}>{retryLabel}</button>}</div>;
  const media = form?.schema.bot.avatar ? form.media?.[form.schema.bot.avatar] : null;
  const avatar = media ? safeLink(media.url) : null;
  const look = form?.appearance ?? {};
  const messaging = !conversationHost && look.style === 'messaging';
  const styleAttributes = messaging ? { 'data-style': 'messaging', 'data-wallpaper': look.wallpaper ?? appearanceDefaults.wallpaper, 'data-choices': look.choiceStyle ?? appearanceDefaults.choiceStyle, 'data-tails': look.bubbleTails === false ? 'off' : 'on' } : {};
  const botName = form?.schema.bot.name ?? 'ChatFlow';
  // Optional direct contact (e.g. WhatsApp) below the conversation, for visitors who would rather talk than fill in the form.
  const contactSettings = form?.schema.bot.contact;
  const contactUrl = contactSettings?.url ? safeLink(interpolateLink(contactSettings.url, state.answers, controller.meta)) : null;
  const contactIcon = contactUrl ? contactIconFor(contactUrl, contactSettings?.icon) : 'none';
  const contactLabel = contactSettings?.label || phrase(contactUrl && isWhatsapp(contactUrl) ? 'whatsapp' : 'contactUs');
  const contactBackground = safeColor(contactSettings?.color), contactText = safeColor(contactSettings?.textColor);
  const contactOpen = isOpen(contactSettings?.hours, new Date(clock));
  const contactClosedMessage = !contactOpen && contactSettings?.hours?.outside === 'message' && contactSettings.hours.message ? interpolateText(contactSettings.hours.message) : '';
  const contact = contactUrl && contactOpen && <a className={`contact-link${isWhatsapp(contactUrl) ? ' is-whatsapp' : ''}`} href={contactUrl} target="_blank" rel="noopener noreferrer" aria-label={`${contactLabel} (${phrase('opensNewTab')})`} onClick={() => controller.contactClicked()}
    style={{ ...(contactBackground ? { background: contactBackground, borderColor: contactBackground } : {}), ...(contactText ? { color: contactText } : {}) }}>
    {contactIcon !== 'none' && <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d={contactIcons[contactIcon]} /></svg>}
    <span>{contactLabel}</span>
  </a>;
  const controls = <>
      {state.phase === 'ready' && step && <div ref={active} className={`active${messages.slice(0, shown).some(message => markdownText(interpolateRich(message)).trim()) ? ' has-prompt' : ''}`} key={step.id}>
        {!enabled && <span className="sr-only" role="status">{phrase('loading')}</span>}
        {enabled && <>
          {step.helpText && <p id={`help-${step.id}`} className="help"><Markdown text={interpolateRich(step.helpText)} /></p>}
          {step.type === 'summary' && summary()}
          {step.type === 'statement' && !waitsForButton(step) ? null : ['statement', 'summary'].includes(step.type) ? <button disabled={state.busy} onClick={async () => { await controller.answer(null); if (step.type === 'summary' && !controller.state.activeId) await controller.submit(honeypot); }}>{step.settings?.buttonLabel ?? phrase(step.type === 'summary' ? 'submit' : 'continue')}</button> : <FieldInput conversation={!!conversationHost} launcher={launcher} key={`${step.id}:${JSON.stringify(controller.inputValue(step))}`} step={{ ...step, label: interpolateText(step.label), settings: { ...step.settings, ...(step.settings?.consentText ? { consentText: interpolateRich(step.settings.consentText) } : {}) } }} value={controller.inputValue(step)} disabled={state.busy || state.conflict || !!state.completion} phrase={phrase} onAnswer={async value => { await controller.answer(value); if (controller.state.fieldError) focusActive(active.current, step.type); }} {...(state.form?.features.uploads && !controller.options.preview ? { upload: (file: File) => upload(step, file) } : {})} {...(state.fieldError ? { error: phrase(state.fieldError) } : {})} {...(form?.media ? { media: form.media } : {})} />}
          {/* Under the visitor's input, where they are looking. */}
          {state.fieldError && <p id={`error-${step.id}`} className="field-error" role="alert">{phrase(state.fieldError)}</p>}
          {step.type !== 'file_upload' && controller.canSkip && <button className="link-button" disabled={state.busy || state.conflict} onClick={() => void controller.answer(null)}>{phrase('skip')}</button>}
        </>}
      </div>}
      {/* With review off the button only appears if the automatic submit could not finish (offline, captcha, server error). */}
      {state.phase === 'ready' && !step && (review !== 'off' || autoSubmitted) && <div className={conversationHost ? "active final" : undefined} ref={active}>{review === 'show' && summary()}<button disabled={state.busy || state.offline || state.conflict} onClick={() => void controller.submit(honeypot)}>{phrase(state.error === 'submissionPending' ? 'retry' : 'submit')}</button></div>}
  </>;
  return <section className={`chat ${controller.options.mode === 'fullpage' ? 'fullpage' : ''}`} {...styleAttributes} dir={globalThis.document?.documentElement.dir === 'rtl' ? 'rtl' : 'ltr'} aria-label={form?.title ?? 'ChatFlow'} aria-busy={state.busy} onKeyDownCapture={e => { delete e.currentTarget.dataset.pointer; engaged.current = true; controller.engage(); }} onPointerDown={e => { e.currentTarget.dataset.pointer = ''; engaged.current = true; controller.engage(); }} onInput={() => controller.changed()}>
    {!conversationHost && <header><div className="identity">{avatar && /^https?:/.test(avatar) ? <img src={avatar} alt={media?.alt ?? phrase('botAvatar')} /> : <span className="avatar" aria-hidden="true">{launcher ? icon('M21 12a9 9 0 0 1-13 8l-5 1 1-5a9 9 0 1 1 17-4ZM8 10h8M8 14h5') : [...botName.trim()][0] ?? ''}</span>}<div><strong>{botName}</strong>{state.offline && <small>{phrase('offline')}</small>}</div></div><nav aria-label={phrase('formDialog')}>{(answered || state.phase === 'done') && state.phase !== 'resume' && askRestart}</nav>{closable && <button type="button" className="close-chat" title={launcher ? phrase('minimizeChat') : undefined} aria-label={phrase(controller.options.mode === 'launcher' ? 'minimizeChat' : 'closeChat')} onClick={onClose}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d={controller.options.mode === 'launcher' ? 'M5 12h14' : 'M6 6l12 12M18 6L6 18'} stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none" /></svg></button>}</header>}
    <div className={conversationHost ? "sr-only" : "progress"} role="progressbar" aria-label={phrase('progress')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(state.phase === 'done' ? 100 : state.path?.progress ?? 0)}><span style={{ width: `${state.phase === 'done' ? 100 : state.path?.progress ?? 0}%` }} /></div>
    {controller.options.preview && <p className="notice">{phrase('preview')}</p>}
    {!controller.options.preview && globalThis.location?.protocol === 'http:' && !['localhost', '127.0.0.1'].includes(location.hostname) && <p className="notice" role="alert">{phrase('insecure')}</p>}
    {/* Not <main>: the chat sits inside the host page, which has its own. */}
    <div className="conversation">
      {route && <Purpose pencil={conversationHost && pencil} route={route} locked={!controller.canChangePurpose} phrase={phrase} />}
      {state.phase === 'loading' && <p role="status">{phrase('loading')}</p>}
      {state.phase === 'resume' && <section className="notice"><p>{phrase(state.newerVersion ? 'newerVersion' : 'welcomeBack')}</p><button disabled={state.busy} onClick={() => void controller.continueSaved()}>{phrase(state.newerVersion ? 'continueOld' : 'continue')}</button>{restart}</section>}
      {state.phase !== 'resume' && visibleSteps.map(s => <section key={s.id} className="step" aria-label={s.label}>
        {(s.id === state.activeId && state.phase === 'ready' ? s.messages.slice(0, shown) : s.messages).map((message, index) => bot(message, index))}
        {s.id !== state.activeId && Object.prototype.hasOwnProperty.call(state.answers, s.key) && <button className="bubble user" disabled={state.busy || state.phase !== 'ready'} onClick={() => controller.edit(s.id)}>{(s.type === 'file_upload' ? filenames.current.get(String(state.answers[s.key])) : undefined) ?? answerLabel(s, state.answers[s.key], phrase, locale)}{pencil}<small className={pencil ? 'sr-only' : undefined}>{phrase('edit')}<span className="sr-only">: {s.label}</span></small></button>}
        {s.id !== state.activeId && reactions(s, state.answers[s.key]).map((message, index) => bot(message, `reaction-${index}`))}
      </section>)}
      <div className="sr-only" aria-live="polite" aria-atomic="false">{state.phase === 'ready' ? messages.slice(0, shown).map((message, index) => <p key={`${state.activeId}-${index}`}>{markdownText(interpolateRich(message))}</p>) : state.phase === 'done' ? <><p>{phrase('complete')}</p>{state.completion?.ending.messages.slice(0, endingCount).map((message, index) => <p key={index}>{markdownText(message)}</p>)}</> : null}</div>
      {!conversationHost && controls}
      {state.phase === 'submitting' && <><p role="status">{phrase('loading')}</p><slot name="cff-captcha" /></>}
      {state.phase === 'done' && state.completion && <section ref={ending} tabIndex={-1} className="ending" aria-label={phrase('complete')}>
        {state.completion.ending.messages.length
          ? <div className="receipt"><span aria-hidden="true">✓</span> {phrase('submitted')}</div>
          : <div className="bubble bot">{phrase('complete')}</div>}
        {state.completion.ending.messages.slice(0, endingCount).map((message, index) => <div className="bubble bot" key={index}><Markdown text={message} /></div>)}
        {endingCount >= state.completion.ending.messages.length && <>
          {state.completion.redirectUrl && (controller.options.preview ? <p className="notice">{phrase('previewRedirect')}: {state.completion.redirectUrl}</p> : <p role="status">{phrase('redirecting')}</p>)}
          {state.completion.ending.buttons.map(button => {
            const url = button.url ? safeLink(button.url) : null;
            return button.action === 'restart' ? <button key={button.id} disabled={state.busy || state.offline} onClick={() => void controller.restart()}>{button.label}</button> : button.action === 'close' ? <button key={button.id} onClick={onClose}>{button.label}</button> : button.action === 'link' && url ? <a className="button" key={button.id} href={url} target="_blank" rel="noopener noreferrer">{button.label}</a> : null;
          })}
        </>}
      </section>}
      {state.conflict && <section className="notice is-error" role="alert"><p>{phrase('conflict')}</p><button disabled={state.busy || state.offline} onClick={() => void controller.resolveConflict(false)}>{phrase('useServer')}</button><button disabled={state.busy || state.offline} onClick={() => void controller.resolveConflict(true)}>{phrase('useLocal')}</button></section>}
      {error}
      {restartConfirm}
      <div ref={last} />
    </div>
    {conversationHost && controls}
    {(contact || contactClosedMessage) && <div className="contact-bar">{contact || <p className="contact-closed">{contactClosedMessage}</p>}</div>}
    {!controller.options.preview && <><label className="honeypot" aria-hidden="true">{phrase('honeypot')}<input type="text" name="cff_website_check" maxLength={255} autoComplete="off" tabIndex={-1} value={honeypot} onInput={e => setHoneypot(e.currentTarget.value)} /></label><span className="sr-only" role="status">{state.offline ? phrase(form?.session.savePartial === false ? 'offlineNoSave' : 'offline') : state.storageUnavailable ? phrase('storageUnavailable') : ''}</span>{(state.offline || state.storageUnavailable || (form?.session.resumeEnabled && form.session.storageNotice) || (form?.session.magicLinks?.enabled && state.phase === 'ready')) && <footer>{(state.offline || state.storageUnavailable) && <p className="status-notice">{phrase(state.offline ? (form?.session.savePartial === false ? 'offlineNoSave' : 'offline') : 'storageUnavailable')}</p>}
      {form?.session.resumeEnabled && form.session.storageNotice && state.phase !== 'done' && <p className="status-notice session-note">{phrase('sessionStorage')}</p>}
      {form?.session.magicLinks?.enabled && state.phase === 'ready' && <div className="cff-magic">
        <button disabled={state.busy || state.offline || state.conflict} onClick={() => { if (!window.confirm(phrase('magicEmailConfirm'))) return; void controller.magicLink('email').then(() => setMagicStatus(phrase('magicEmailAccepted'))).catch(() => setMagicStatus(phrase('magicEmailError'))); }}>{phrase('magicEmail')}</button>
        {form.session.magicLinks.whatsapp && <button disabled={state.busy || state.offline || state.conflict} onClick={() => { if (!window.confirm(phrase('magicShareConfirm'))) return; void controller.magicLink('whatsapp').then(async result => {
          if (!result.link) { setMagicStatus(phrase('magicShareError')); return; }
          try { if (navigator.share) await navigator.share({ text: result.link }); else { await navigator.clipboard.writeText(result.link); setMagicStatus(phrase('magicCopied')); } }
          catch { setMagicStatus(phrase('magicCancelled')); }
        }).catch(() => setMagicStatus(phrase('magicShareError'))); }}>{phrase('magicShare')}</button>}
        <small role="status">{magicStatus}</small>
      </div>}</footer>}</>}
  </section>;
}
