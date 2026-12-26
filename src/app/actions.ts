'use server';

import { site } from '@/lib/site';

export interface ContactState {
  status: 'idle' | 'sent' | 'error';
  message?: string;
  values?: { name: string; email: string; message: string };
}

const LIMITS = { name: 100, email: 200, message: 5000 };

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const field = (key: string) => String(formData.get(key) ?? '').trim();
  const values = { name: field('name'), email: field('email'), message: field('message') };
  const fail = (message: string): ContactState => ({ status: 'error', message, values });

  // Hidden field that people never see; only bots fill it in.
  if (field('website')) return { status: 'sent' };

  if (!values.name || !values.email || !values.message) {
    return fail('Please fill in your name, email and message.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return fail('That email address doesn’t look right. Please check it.');
  }
  if (
    values.name.length > LIMITS.name ||
    values.email.length > LIMITS.email ||
    values.message.length > LIMITS.message
  ) {
    return fail('That message is too long. Please shorten it a little.');
  }

  const unavailable = `Your message wasn’t sent. Please email me at ${site.email} instead.`;
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('Contact form: RESEND_API_KEY is not set, so the message was not sent.');
    return fail(unavailable);
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? 'Portfolio <onboarding@resend.dev>',
        to: site.email,
        reply_to: values.email,
        subject: `Portfolio message from ${values.name.replace(/\s+/g, ' ')}`,
        text: `${values.message}\n\n${values.name}\n${values.email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error('Contact form: Resend answered', response.status, await response.text());
      return fail(unavailable);
    }
  } catch (error) {
    console.error('Contact form: could not reach Resend.', error);
    return fail(unavailable);
  }

  return { status: 'sent' };
}
