export default function Badge({ children, variant = "default", className = "" }) {
  const variants = {
    default: "border-accent text-accent bg-accent/10",
    muted: "border-rule text-ink-muted bg-bg-surface",
    signal: "border-signal text-signal bg-signal/10",
    warn: "border-warn text-warn bg-warn/10",
    error: "border-error text-error bg-error/10",
  };

  const v = variants[variant] || "";
  const c = className ? ` ${className}` : "";
  return (
    <span
      className={`inline-flex items-center font-mono text-xs uppercase tracking-wide px-2.5 py-0.5 rounded border ${v}${c}`}
    >
      {children}
    </span>
  );
}
