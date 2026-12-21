import { Link } from "react-router";
import { Clock, MapPin, Sparkles } from "lucide-react";
import { formatDate } from "../../utils/dates";
import Badge from "../ui/Badge";
import StatusMeta from "../ui/StatusMeta";

export default function EventCard({ event }) {
  const { title, date, time, location, status, tags, description, id } = event;
  const formattedDate = formatDate(date, { weekday: "short", month: "short", day: "numeric" });

  return (
    <article className="border border-rule rounded-xl card-lift p-6 group overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative z-10">
        <StatusMeta id={id} status={status} />
        <h3 className="text-xl md:text-2xl font-display font-bold text-ink tracking-tight mb-3">
          <Link to={`/events/${id}`} className="hover:text-accent transition-colors duration-200">
            {title}
          </Link>
        </h3>
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted mb-4">
          <Clock size={14} className="text-accent" aria-hidden="true" />
          <span>{formattedDate} · {time}</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted mb-4">
          <MapPin size={14} className="text-accent" aria-hidden="true" />
          <span>{location}</span>
        </div>
        <p className="text-sm font-body text-ink-muted leading-relaxed mb-6">
          {description}
        </p>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map((tag) => (
              <Badge key={tag} variant="muted">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        <Link
          to={`/events/${id}`}
          className="inline-flex items-center gap-1.5 font-body text-sm font-medium text-accent hover:text-accent-glow transition-colors duration-200 group"
        >
          View details
          <Sparkles size={14} className="group-hover:animate-pulse transition-transform duration-300" />
        </Link>
      </div>
    </article>
  );
}
