import { forwardRef } from "react";

export default forwardRef(
  ({ className = "", variant = "primary", size = "md", asChild = false, ...props }, ref) => {
    const Comp = asChild ? (props.as || "button") : "button";

    const base =
      "inline-flex items-center justify-center gap-2 font-body font-medium rounded border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:pointer-events-none";
    const variants = {
      primary:
        "bg-accent text-bg hover:bg-accent-glow hover:text-bg border-accent shadow-[0_0_15px_rgba(45,183,229,0.3)]",
      secondary:
        "bg-bg-surface text-ink hover:bg-accent border-rule hover:border-accent",
      ghost:
        "bg-transparent text-ink-muted hover:text-accent hover:bg-bg-surface border-transparent",
      outline:
        "bg-transparent text-ink border-rule hover:border-accent hover:text-accent",
    };
    const sizes = {
      sm: "px-3 py-1.5 text-xs",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base",
    };

    const v = variants[variant] || "";
    const s = sizes[size] || "";
    const c = className ? ` ${className}` : "";
    const cls = `${base} ${v} ${s}${c}`.trim();

    return (
      <Comp ref={ref} className={cls} {...props} />
    );
  },
);

Button.displayName = "Button";
