import { __, sprintf } from '@/lib/i18n';

/** An email (or custom action) of a submission, as the outbox keeps it. */
export interface Delivery {
  id: number;
  channel: string;
  destination_id: string;
  status: string;
  attempts: number;
  last_error: string | null;
  created_at: string;
}

/** The subjects of the form's emails by ID. */
type Subjects = Record<string, string>;
type Tone = 'success' | 'secondary' | 'destructive';

/** Who gets it, and the subject the form gave it, to tell several apart. */
export function deliveryName(delivery: Pick<Delivery, 'channel' | 'destination_id'>, subjects: Subjects = {}): string {
  const subject = subjects[delivery.destination_id]?.trim();
  const named = (kind: string) => (subject ? sprintf(__('%1$s: “%2$s”'), kind, subject) : kind);
  switch (delivery.channel) {
    case 'admin_mail': return named(__('Email to your team'));
    case 'autoresponder': return named(__('Reply to the visitor'));
    case 'chatflow.site_emails': return __('Site-wide emails');
    default: return __('Custom action');
  }
}

export function deliveryStatus(delivery: Pick<Delivery, 'status' | 'attempts'>): { label: string; tone: Tone } {
  switch (delivery.status) {
    case 'sent': return { label: __('Sent'), tone: 'success' };
    case 'failed': return { label: __('Sending failed'), tone: 'destructive' };
    case 'processing': return { label: __('Sending…'), tone: 'secondary' };
    case 'cancelled': return { label: __('Cancelled'), tone: 'secondary' };
    default: return { label: delivery.attempts > 0 ? __('Being tried again') : __('Waiting to be sent'), tone: 'secondary' };
  }
}

/** Why it was not sent, for staff; the code itself is under "For developers". */
export function deliveryProblem(code: string | null): string {
  if (!code || code === 'cancelled') return '';
  if (code.includes('mail_invalid_recipient')) return __('The email address is not valid.');
  if (code.includes('mail_invalid')) return __('The email could not be put together. Check this email in the form.');
  if (code.includes('mail_exception')) return __('The mail server refused it or did not answer.');
  if (code.includes('destination_missing')) return __('This email is no longer in the form.');
  if (code.includes('worker_interrupted') || code.includes('schedule_failed')) return __('Sending was interrupted.');
  return __('Something went wrong while sending.');
}

/** A line of the history: `{code, deliveryId, attempt}` as JSON, where the code ends in what happened. */
export function historyText(body: string, deliveries: readonly Delivery[], subjects: Subjects = {}): string {
  let entry: { code?: unknown; deliveryId?: unknown };
  try {
    entry = JSON.parse(body) as typeof entry;
  } catch {
    entry = {}; // Older ones are plain text.
  }
  const code = typeof entry?.code === 'string' ? entry.code : body;
  const delivery = deliveries.find((item) => item.id === Number(entry?.deliveryId));
  const name = delivery ? deliveryName(delivery, subjects) : __('Email');
  if (code === 'manual_retry') return sprintf(__('%s: sent again by hand'), name);
  if (code.endsWith('_sent')) return sprintf(__('%s: sent'), name);
  if (code.endsWith('_cancelled')) return sprintf(__('%s: cancelled'), name);
  return sprintf(__('%1$s: not sent. %2$s'), name, deliveryProblem(code));
}
