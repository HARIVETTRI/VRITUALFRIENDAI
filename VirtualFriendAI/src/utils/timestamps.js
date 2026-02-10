export function formatTimestamp(date) {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleString();
}
