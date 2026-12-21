import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { Menu, X } from "lucide-react";
import { useData } from "../../context/DataContext";
import ThemeToggle from "../ui/ThemeToggle";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/events", label: "Events" },
  { to: "/team", label: "Team" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { siteConfig } = useData();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape" && open) setOpen(false);
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "A" || e.key === "a")) {
        e.preventDefault();
        navigate("/admin");
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, navigate]);

  const linkClass = ({ isActive }) =>
    `font-body text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1 rounded px-3 py-2 ${
      isActive
        ? "text-accent bg-accent/10"
        : "text-ink-muted hover:text-accent hover:bg-bg-surface"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-bg/95 backdrop-blur-[4px] border-b border-rule">
      <nav
        aria-label="Main navigation"
        className="max-w-6xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between"
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 font-display font-bold text-xl text-ink hover:text-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1 rounded group"
        >
          <span className="w-9 h-9 rounded bg-bg-surface border border-accent/30 flex items-center justify-center font-mono text-xs font-bold text-accent group-hover:bg-accent group-hover:text-bg transition-all duration-300">
            &gt;_
          </span>
          <span className="hidden md:inline">{siteConfig.clubName}</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </div>

        {/* Desktop: theme toggle */}
        <div className="hidden md:flex items-center gap-2">
          <ThemeToggle />
        </div>

        {/* Mobile: theme toggle + hamburger */}
        <div className="flex md:hidden items-center gap-1">
          <ThemeToggle />
          <button
            className="p-2.5 rounded bg-bg-surface border border-rule text-ink hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1 min-h-[44px] min-w-[44px] inline-flex items-center justify-center"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-rule bg-bg-surface"
        >
          <div className="px-6 py-4 flex flex-col gap-2">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
