export default function SectionHeading({
  title,
  subtitle,
  align = "left",
  className = "",
}) {
  const alignClass = align === "center" ? "text-center" : "text-left";
  const cls = className ? ` ${className}` : "";
  return (
    <div className={`mb-12 ${alignClass}${cls}`}>
      <span className="font-mono text-xs text-ink-muted uppercase tracking-widest block mb-3">
        {title.split(" ").map((w, i) => (
          <span key={i} className="inline-block">
            {w}
            {i < title.split(" ").length - 1 && " "}
          </span>
        ))}
      </span>
      <h2 className="text-4xl md:text-5xl font-display font-bold text-ink tracking-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base font-body text-ink-muted leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
