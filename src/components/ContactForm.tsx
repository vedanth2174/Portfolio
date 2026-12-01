'use client';

import { useActionState } from 'react';
import { submitContact } from '../app/contact-action';

export function ContactForm() {
  const [result, action, pending] = useActionState(submitContact, '');

  return (
    <form className="contact-form" action={action}>
      <label>Your name<input name="name" autoComplete="name" maxLength={100} required /></label>
      <label>Email<input name="email" autoComplete="email" type="email" maxLength={254} required /></label>
      <label className="message-field">Message<textarea name="message" rows={4} minLength={5} maxLength={3000} required /></label>
      <button className="button dark" type="submit" disabled={pending}>{pending ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span></button>
      <p className="form-status" role="status">{result}</p>
    </form>
  );
}
