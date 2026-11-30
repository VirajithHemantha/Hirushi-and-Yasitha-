/**
 * Single source of truth for the invitation.
 * Change details here and the whole site + admin page update.
 */
export const WEDDING = {
  brideName: 'Hirushi',
  brideFullName: 'Hirushi Liyanage',
  groomName: 'Yasitha',
  groomFullName: 'Yasitha De Silva',

  brideParents: 'Chamali & Palitha Liyanage',
  groomParents: 'Badra & U. R. De Silva',

  eventName: 'Poruwa Ceremony',
  eventTime: 'at the auspicious time',
  blessingLine: 'as they begin a lifetime of love, laughter, and cherished memories together.',
  closingLine: 'Your presence and blessings would make our day complete.',

  // Sri Lanka time (UTC+05:30). The ceremony is at the auspicious time,
  // so the countdown runs to the start of the wedding day.
  dateISO: '2027-03-04T00:00:00+05:30',
  dayLabel: 'Thursday',
  dayNumber: '04',
  daySuffix: 'th',
  monthLabel: 'March',
  yearLabel: '2027',
  dateLabel: '04th March 2027',
  /** Optional, e.g. '15th February 2027'. Leave empty to hide. */
  rsvpBy: '',

  venueName: 'The Kingsbury',
  venueCity: 'Colombo · Sri Lanka',
  mapEmbedUrl: 'https://maps.google.com/maps?q=The+Kingsbury+Hotel+Colombo&hl=en&z=15&output=embed',
  mapLinkUrl: 'https://www.google.com/maps/search/?api=1&query=The+Kingsbury+Hotel+Colombo',

  logoUrl: '/logo.png',
  introVideoUrl: '/gemini_generated_video_aa1fdb85.mp4',
  /** Optional background music (put an .mp3 in /public and set e.g. '/music.mp3'). Empty = no music button. */
  musicUrl: '',
} as const;

/** Google Calendar "add event" link (all-day event on the wedding date). */
export const CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent(`Wedding of ${WEDDING.brideName} & ${WEDDING.groomName}`)}` +
  '&dates=20270304/20270305' +
  `&details=${encodeURIComponent(`${WEDDING.eventName} ${WEDDING.eventTime}`)}` +
  `&location=${encodeURIComponent(`${WEDDING.venueName}, Colombo, Sri Lanka`)}`;

/**
 * Google Apps Script Web App URL (RSVP + Wishes → Google Sheet).
 * Deploy google-apps-script/code.gs (see SETUP.md) and paste the /exec URL here.
 */
export const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzCo5mpABCEXENksSxc0rN-6RzbLnqu4JaHsk3HqgcmN63sODAw8edJvvJvrQ7aagN_hA/exec';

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
  const raw = pathname.replace(/^\/+|\/+$/g, '');
  if (!raw || raw.toLowerCase() === 'admin') return '';
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    /* keep raw */
  }
  return decoded.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
}
