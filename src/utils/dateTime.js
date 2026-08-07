const DATE_OPTIONS = {
  month: 'short',
  day: '2-digit',
  year: 'numeric',
};

const FULL_DATE_OPTIONS = {
  weekday: 'long',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
};

const DATE_TIME_OPTIONS = {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
};

export const getUTCDateString = (date = new Date()) => date.toISOString().split('T')[0];

export const getUTCYear = (date = new Date()) => date.getUTCFullYear();

export const getUTCWeekday = (date = new Date()) =>
  date.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });

export const formatDateUTC = (date = new Date(), options = DATE_OPTIONS) =>
  date.toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });

export const formatTimeUTC = (date = new Date(), options = { hour: '2-digit', minute: '2-digit' }) =>
  date.toLocaleTimeString('en-US', { ...options, timeZone: 'UTC' });

export const formatDateTimeUTC = (date = new Date(), options = DATE_TIME_OPTIONS) =>
  date.toLocaleString('en-US', { ...options, timeZone: 'UTC' });

export const getUTCFullDate = (date = new Date()) =>
  date.toLocaleDateString('en-US', { ...FULL_DATE_OPTIONS, timeZone: 'UTC' });

export const getUTCMinutes = (date = new Date()) =>
  date.getUTCHours() * 60 + date.getUTCMinutes();

export const parseUTCDate = (value) => {
  if (!value) return null;
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);
  if (dateOnly) {
    return new Date(`${value}T23:59:59Z`);
  }
  const normalized =
    value.endsWith('Z') || /\+\d{2}:\d{2}$/.test(value)
      ? value
      : `${value}Z`;
  return new Date(normalized);
};
