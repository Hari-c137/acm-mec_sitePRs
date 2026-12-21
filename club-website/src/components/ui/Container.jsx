export default function Container({ children, className = "" }) {
  const cls = className ? ` ${className}` : "";
  return (
    <div className={`max-w-6xl mx-auto px-6 md:px-8${cls}`}>
      {children}
    </div>
  );
}
