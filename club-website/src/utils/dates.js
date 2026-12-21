export function parseLocalDate(dateStr) {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatDate(dateStr, options = { year: "numeric", month: "short", day: "numeric" }) {
  return new Intl.DateTimeFormat("en-US", options).format(parseLocalDate(dateStr));
}

export function formatRelative(dateStr) {
  const d = parseLocalDate(dateStr);
  const now = new Date();
  const diff = now - d;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return formatDate(dateStr);
}
