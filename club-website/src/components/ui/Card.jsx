export default function Card({ className = "", children, padded = true }) {
  const paddedCls = padded ? "p-6" : "";
  const cls = className ? ` ${className}` : "";
  return (
    <div className={`bg-bg-surface border border-rule rounded-xl card-lift ${paddedCls}${cls}`}>
      {children}
    </div>
  );
}
