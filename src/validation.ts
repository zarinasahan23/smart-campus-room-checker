import type { Minutes } from './booking';

// Parses a 24-hour "HH:MM" string into minutes after midnight.
// Returns null for anything that is not a valid time.
// "24:00" is accepted only when allowEndOfDay is true (for the end time).
export const toMinutes = (hhmm: string, allowEndOfDay = false): Minutes | null => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm.trim());
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (allowEndOfDay && h === 24 && min === 0) return 1440;
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
};

export const formatHHMM = (m: Minutes): string =>
  `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

export const INPUT_ERROR = 'Please enter both times as HH:MM (for example 09:30).';
