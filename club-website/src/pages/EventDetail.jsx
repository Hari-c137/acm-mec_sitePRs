import { Link, useParams } from "react-router";
import { ArrowLeft, MapPin, Clock, ExternalLink } from "lucide-react";
import { useData } from "../context/DataContext";
import Container from "../components/ui/Container";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import StatusMeta from "../components/ui/StatusMeta";
import { formatDate } from "../utils/dates";

export default function EventDetail() {
  const { id } = useParams();
  const { events } = useData();
  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <section className="py-24">
        <Container>
          <div className="text-center max-w-md mx-auto">
            <p className="font-mono text-xs text-ink-muted uppercase tracking-widest mb-4">
              404
            </p>
            <h1 className="text-3xl font-display font-semibold text-ink mb-4">
              Event not found
            </h1>
            <p className="text-base font-body text-ink-muted mb-8">
              This event doesn't exist — it may have been removed or the URL is wrong.
            </p>
            <Button as={Link} to="/events" variant="outline">
              ← Back to Events
            </Button>
          </div>
        </Container>
      </section>
    );
  }

  const { title, date, time, location, status, longDescription, tags, registrationLink } = event;

  const formattedDate = formatDate(date, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <section className="py-16 md:py-24">
      <Container>
        <Link
          to="/events"
          className="inline-flex items-center gap-1.5 font-body text-sm text-ink-muted hover:text-accent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1 rounded mb-8 group"
        >
          <ArrowLeft size={14} aria-hidden="true" className="group-hover:-translate-x-0.5 transition-transform duration-200" />
          Back to Events
        </Link>

        <div className="max-w-2xl">
          <StatusMeta id={id} status={status} />

          <h1 className="text-4xl md:text-5xl font-display font-bold text-ink tracking-tight leading-tight mb-8">
            {title}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="p-6 rounded-xl border border-rule bg-bg-surface">
              <div className="flex items-center gap-3 font-mono text-sm text-ink-muted mb-3">
                <Clock size={16} className="text-accent" aria-hidden="true" />
                <span>{formattedDate} · {time}</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-sm text-ink-muted">
                <MapPin size={16} className="text-accent" aria-hidden="true" />
                <span>{location}</span>
              </div>
            </div>

            {registrationLink && (
              <div className="flex items-end">
                <Button
                  as="a"
                  href={registrationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full md:w-auto gap-2"
                >
                  Register
                  <ExternalLink size={14} aria-hidden="true" />
                </Button>
              </div>
            )}
          </div>

          <p className="text-base font-body text-ink leading-relaxed mb-8">
            {longDescription}
          </p>

          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {tags.map((tag) => (
                <Badge key={tag} variant="muted">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
