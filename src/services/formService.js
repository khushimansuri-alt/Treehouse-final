import { getCampusConfig } from '../config/campuses';

// Replace with your Formspree, EmailJS, or backend API endpoint
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '';
let lastSubmitTime = 0;

export async function submitSchoolForm({ formType, payload, honeypot = '' }) {
  // Honeypot anti-spam check
  if (honeypot.trim() !== '') {
    return { ok: true, campus: getCampusConfig(payload.campus) };
  }

  // Client-side rate limit (8 seconds)
  const now = Date.now();
  if (now - lastSubmitTime < 8000) {
    throw new Error('Please wait a few seconds before submitting again.');
  }
  lastSubmitTime = now;

  const campus = getCampusConfig(payload.campus || payload.branch);
  const body = {
    formType,
    routedToEmail: campus.email,
    routedToCampus: campus.name,
    submittedAt: new Date().toISOString(),
    ...payload,
  };

  if (FORM_ENDPOINT) {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      throw new Error('Unable to submit right now. Please try WhatsApp or call the campus.');
    }
  } else {
    // Simulated network delay when no external endpoint is configured yet
    await new Promise((resolve) => setTimeout(resolve, 450));
  }

  return { ok: true, campus };
}
