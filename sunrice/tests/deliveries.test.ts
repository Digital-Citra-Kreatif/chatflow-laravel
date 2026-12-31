import { describe, expect, it } from 'vitest';
import { deliveryName, deliveryProblem, deliveryStatus, historyText, type Delivery } from '@/lib/deliveries';

const subjects = { admin_1: 'New lead' };
const delivery = (changes: Partial<Delivery> = {}): Delivery => ({ id: 5, channel: 'admin_mail', destination_id: 'admin_1', status: 'sent', attempts: 1, last_error: null, created_at: '', ...changes });

describe('email deliveries in words', () => {
  it('names an email by who gets it and its subject', () => {
    expect(deliveryName(delivery(), subjects)).toBe('Email to your team: “New lead”');
    expect(deliveryName(delivery({ channel: 'autoresponder', destination_id: 'gone' }), subjects)).toBe('Reply to the visitor');
    expect(deliveryName(delivery({ channel: 'chatflow.site_emails' }))).toBe('Site-wide emails');
  });

  it('says what became of it, and why it was not sent', () => {
    expect(deliveryStatus(delivery())).toEqual({ label: 'Sent', tone: 'success' });
    expect(deliveryStatus(delivery({ status: 'pending', attempts: 0 })).label).toBe('Waiting to be sent');
    expect(deliveryStatus(delivery({ status: 'pending', attempts: 2 })).label).toBe('Being tried again');
    expect(deliveryStatus(delivery({ status: 'failed' }))).toEqual({ label: 'Sending failed', tone: 'destructive' });
    expect(deliveryProblem('mail_exception')).toBe('The mail server refused it or did not answer.');
    expect(deliveryProblem('mail_invalid_recipient')).toBe('The email address is not valid.');
    expect(deliveryProblem('')).toBe('');
  });

  it('writes the history without codes', () => {
    const line = (code: string) => historyText(JSON.stringify({ code, deliveryId: 5, attempt: 1 }), [delivery()], subjects);
    expect(line('admin_mail_sent')).toBe('Email to your team: “New lead”: sent');
    expect(line('admin_mail_mail_exception')).toBe('Email to your team: “New lead”: not sent. The mail server refused it or did not answer.');
    expect(line('manual_retry')).toBe('Email to your team: “New lead”: sent again by hand');
    expect(historyText('chatflowsite_emails_sent', [])).toBe('Email: sent');
  });
});
