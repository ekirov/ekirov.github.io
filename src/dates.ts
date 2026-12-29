// Dates in Markdown are plain days, so format them in UTC to avoid slipping a day.
export const longDate = (date: Date) =>
  date.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
