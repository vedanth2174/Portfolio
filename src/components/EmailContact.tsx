'use client';

import { useState } from 'react';

export function EmailContact({ email }: { email: string }) {
  const [message, setMessage] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage('Email address copied.');
    } catch {
      setMessage('Select the email address above to copy it manually.');
    }
  }

  return (
    <div>
      <a className="email" href={`mailto:${email}`}>{email} <span aria-hidden="true">↗</span></a>
      <div className="email-actions">
        <button className="button outline" type="button" onClick={copyEmail}>Copy email address</button>
        <a className="button outline" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}>Compose in Gmail <span aria-hidden="true">↗</span></a>
      </div>
      <p className="email-feedback" role="status">{message}</p>
    </div>
  );
}
