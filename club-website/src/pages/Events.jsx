import { useState, useRef, useCallback } from "react";
import { useData } from "../context/DataContext";
import Container from "../components/ui/Container";
import EventCard from "../components/shared/EventCard";
import EventTimeline from "../components/webgl/EventTimeline";

const TABS = ["all", "upcoming", "past"];

export default function Events() {
  const { siteConfig, events } = useData();
  const [activeTab, setActiveTab] = useState("all");
  const tabRefs = useRef([]);

  const handleKeyDown = useCallback(
    (e, index) => {
      let nextIndex = null;
      if (e.key === "ArrowRight") nextIndex = (index + 1) % TABS.length;
      if (e.key === "ArrowLeft") nextIndex = (index - 1 + TABS.length) % TABS.length;
      if (e.key === "Home") nextIndex = 0;
      if (e.key === "End") nextIndex = TABS.length - 1;

      if (nextIndex !== null) {
        e.preventDefault();
        setActiveTab(TABS[nextIndex]);
        tabRefs.current[nextIndex]?.focus();
      }
    },
    [],
  );

  const filtered = events
    .filter((e) => activeTab === "all" || e.status === activeTab)
    .sort((a, b) => {
      const da = new Date(a.date);
      const db = new Date(b.date);
      return activeTab === "upcoming" ? da - db : db - da;
    });

  const emptyMessages = {
    all: siteConfig.eventsPage?.emptyMessages?.all || "No events yet. Check back soon!",
    upcoming: siteConfig.eventsPage?.emptyMessages?.upcoming || "No upcoming events right now — check back soon!",
    past: siteConfig.eventsPage?.emptyMessages?.past || "No past events yet. Stay tuned.",
  };

  return (
    <section className="py-16 md:py-24">
      <Container>
        {/* Header */}
        <p className="font-mono text-xs text-ink-muted uppercase tracking-widest mb-4">
          {siteConfig.eventsPage?.header?.badge || "Events"}
        </p>
        <h1 className="text-5xl md:text-6xl font-display font-bold text-ink tracking-tight leading-[1.08] mb-8">
          {siteConfig.eventsPage?.header?.heading || "What's happening"}
        </h1>

        {/* WebGL timeline for upcoming events */}
        {(activeTab === "all" || activeTab === "upcoming") && (
          <div className="h-96 mb-12 rounded-xl border border-rule bg-bg/50 overflow-hidden">
            <EventTimeline events={filtered} />
          </div>
        )}

        {/* Tab toggle with keyboard arrow navigation */}
        <div
          role="tablist"
          aria-label="Filter events by status"
          className="flex gap-1 p-1 bg-bg-surface border border-rule rounded-xl w-fit mb-10"
        >
          {TABS.map((tab, i) => (
            <button
              key={tab}
              ref={(el) => (tabRefs.current[i] = el)}
              role="tab"
              id={`tab-${tab}`}
              aria-selected={activeTab === tab}
              aria-controls={`tabpanel-${tab}`}
              tabIndex={activeTab === tab ? 0 : -1}
              onClick={() => setActiveTab(tab)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className={`px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1 capitalize ${
                activeTab === tab
                  ? "bg-accent text-bg shadow-[0_0_15px_rgba(45,183,229,0.4)]"
                  : "text-ink-muted hover:text-ink hover:bg-bg/50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          role="tabpanel"
          id={`tabpanel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
        >
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center border border-rule rounded-xl bg-bg/50">
              <p className="font-mono text-sm text-ink-muted">
                {emptyMessages[activeTab]}
              </p>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
