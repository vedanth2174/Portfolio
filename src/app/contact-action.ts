'use server';

import { appendFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

export async function submitContact(_: string, form: FormData): Promise<string> {
  const name = String(form.get('name') ?? '').trim();
  const email = String(form.get('email') ?? '').trim();
  const message = String(form.get('message') ?? '').trim();

  if (!name || name.length > 100 || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 5 || message.length > 3000) {
    return 'Enter your name, a valid email, and a message of 5 to 3,000 characters.';
  }

  try {
    const inbox = process.env.CONTACT_INBOX_DIR || join(process.cwd(), '.portfolio-inbox');
    await mkdir(inbox, { recursive: true, mode: 0o700 });
    await appendFile(join(inbox, 'messages.jsonl'), JSON.stringify({
      receivedAt: new Date().toISOString(), name, email, message,
    }) + '\n', { encoding: 'utf8', mode: 0o600 });
    return 'Message sent. Thanks for reaching out!';
  } catch {
    return 'The message could not be saved. Please try again or use the email link.';
  }
}
