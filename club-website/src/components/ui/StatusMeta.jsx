export default function StatusMeta({ id, status }) {
  const isActive = status === "upcoming" || status === "published";
  const dotColor = isActive ? "text-signal" : "text-ink-muted";
  const label = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <div className="flex items-center gap-2 font-mono text-xs text-ink-muted uppercase tracking-wide mb-2">
      <span>#{id}</span>
      <span className="text-rule">·</span>
      <span className={`flex items-center gap-1 ${dotColor}`}>
        <span className={`inline-block w-1.5 h-1.5 rounded-full bg-current ${dotColor}`} aria-hidden="true" />
        {label}
      </span>
    </div>
  );
}
