'use client';

import * as React from 'react';
import { sendMessage, type ContactState } from '@/app/actions';

const inputClass =
  'mt-2 block w-full rounded-xl border border-line bg-raised px-3.5 py-3 font-medium text-foreground';
const initialState: ContactState = { status: 'idle' };

export function ContactForm() {
  const [state, formAction, pending] = React.useActionState(sendMessage, initialState);

  if (state.status === 'sent') {
    return (
      <div role="status" className="flex h-full min-h-[320px] flex-col justify-end">
        <h3 className="mb-2 text-[40px] leading-none font-extrabold tracking-[-0.035em]">
          Message sent
        </h3>
        <p className="text-muted">Thanks for writing. I&rsquo;ll reply by email.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <label className="font-semibold">
        Your name
        <input
          type="text"
          name="name"
          autoComplete="name"
          required
          maxLength={100}
          defaultValue={state.values?.name}
          className={inputClass}
        />
      </label>
      <label className="font-semibold">
        Your email
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={200}
          defaultValue={state.values?.email}
          className={inputClass}
        />
      </label>
      <label className="font-semibold">
        Message
        <textarea
          name="message"
          rows={5}
          required
          maxLength={5000}
          defaultValue={state.values?.message}
          className={`${inputClass} resize-y`}
        />
      </label>
      <div hidden>
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state.status === 'error' && (
        <p role="alert" className="rounded-xl bg-foreground px-4 py-3 font-semibold text-ink">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="cursor-pointer self-start rounded-xl bg-primary px-[30px] py-3.5 font-extrabold text-ink transition-colors hover:bg-foreground disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
