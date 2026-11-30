/**
 * Single source of truth for the invitation.
 * Change details here and the whole site + admin page update.
 */
export const WEDDING = {
  groomName: 'Samri',
  brideName: 'Ishadha',

  hosts: 'Mr. & Mrs. S.H.M Safeek',
  groomRelation: 'their beloved Son',
  brideParents: 'Mr & Mrs. M.N.M Iftikar',

  eventName: 'Waleema Ceremony',
  quote: 'Two hearts, one path, now one life.',
  closingLine: 'Your graceful presence will be a blessing for us.',

  // Sri Lanka time (UTC+05:30)
  dateISO: '2026-12-21T19:30:00+05:30',
  dateLabel: '21st December 2026',
  dayLabel: 'Monday',
  timeLabel: '7.30 pm onwards',
  rsvpBy: '14th December 2026',

  venueName: 'Champa Reception Hall',
  venueCity: 'Galagedara',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Champa+Reception+Hall+Galagedara&hl=en&z=15&output=embed',
  mapLinkUrl:
    'https://www.google.com/maps/search/?api=1&query=Champa+Reception+Hall+Galagedara',

  invitationCardUrl: '/invitation-card.jpg',
  musicUrl: '/Wedding Nasheed - Muhammad Al Muqit.mp3',
} as const;

/**
 * Google Apps Script Web App URL (Deploy > New deployment > Web app).
 * Set VITE_GOOGLE_APPS_SCRIPT_URL in a .env file, or paste the URL below.
 */
export const GOOGLE_SCRIPT_URL: string =
  (import.meta.env?.VITE_GOOGLE_APPS_SCRIPT_URL as string | undefined) ||
  'PASTE_YOUR_WEB_APP_URL_HERE';

export const isSheetConfigured = () => GOOGLE_SCRIPT_URL.startsWith('https://script.google.com/');

/** Sends a row to the Google Sheet via Apps Script. */
export async function sendToSheet(payload: Record<string, string>) {
  if (!isSheetConfigured()) {
    throw new Error('Google Sheet URL is not configured (see src/config.ts).');
  }
  // text/plain + no-cors avoids the CORS preflight that Apps Script cannot answer.
  await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });
}

/* ---------------- Guest name helpers (shared by site + admin) ---------------- */

export const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;
export type Prefix = (typeof PREFIXES)[number];

/**
 * Combines prefix + name into the name shown on the invitation.
 * "Dear" is a message-style option, so it never becomes part of the name
 * (the WhatsApp greeting already starts with "Dear").
 */
export function getDisplayName(prefix: Prefix, rawName: string): string {
  const name = rawName.trim().replace(/\s+/g, ' ');
  if (!name) return '';
  switch (prefix) {
    case 'Family':
      return `${name} and Family`;
    case 'Dear':
      return name;
    default:
      return `${prefix} ${name}`;
  }
}

/** Reads the guest name from the URL path: /{encoded display name} */
export function getGuestFromPath(pathname: string): string {
  const raw = pathname.replace(/^\/+|\/+$/g, '').replace(/^waleema\/?/i, '');
  if (!raw || raw.toLowerCase() === 'admin') return '';
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    /* keep raw */
  }
  return decoded.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
}
