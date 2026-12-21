import { useState } from "react";
import { Mail, Phone, Send } from "lucide-react";
import { useData } from "../context/DataContext";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

export default function Contact() {
  const { siteConfig } = useData();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus("success");
        e.target.reset();
      } else {
        setSubmitStatus("error");
      }
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="font-mono text-xs text-ink-muted uppercase tracking-widest mb-4">
              {siteConfig.contact?.header?.badge || "Contact"}
            </p>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-ink tracking-tight leading-[1.08] mb-6">
              {siteConfig.contact?.header?.heading || "Get in touch"}
            </h1>
            <p className="text-base font-body text-ink-muted leading-relaxed mb-10">
              {siteConfig.contact?.header?.description || "Whether you want to join, collaborate, or just ask a question — we're easy to reach."}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block font-mono text-xs text-ink-muted mb-2 uppercase tracking-widest">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-bg border border-rule text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-ink-muted mb-2 uppercase tracking-widest">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-bg border border-rule text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-ink-muted mb-2 uppercase tracking-widest">
                  Subject
                </label>
                <select
                  name="subject"
                  className="w-full px-4 py-3 rounded-lg bg-bg border border-rule text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200"
                >
                  <option value="Membership Inquiry">Membership Inquiry</option>
                  <option value="Event Question">Event Question</option>
                  <option value="Sponsorship / Partnership">Sponsorship / Partnership</option>
                  <option value="General Question">General Question</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-xs text-ink-muted mb-2 uppercase tracking-widest">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-bg border border-rule text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200"
                  placeholder="What's on your mind?"
                />
              </div>
              <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={16} className="ml-2" />
              </Button>
            </form>

            {submitStatus === "success" && (
              <div className="mt-6 p-4 rounded-lg bg-signal/10 border border-signal/20 text-signal">
                Thanks — we'll get back to you soon.
              </div>
            )}
            {submitStatus === "error" && (
              <div className="mt-6 p-4 rounded-lg bg-error/10 border border-error/20 text-error">
                Something went wrong. Please try again or email us directly.
              </div>
            )}
          </div>

          <div className="space-y-8">
            <div className="p-8 rounded-xl border border-rule bg-bg-surface">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 rounded-lg bg-bg border border-accent/30 flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-ink mb-1">
                    {siteConfig.contact?.emailCard?.heading || "Email us"}
                  </h3>
                  <p className="text-sm font-body text-ink-muted">
                    {siteConfig.contact?.emailCard?.description || "The best way to reach us for membership inquiries, event questions, or partnership opportunities."}
                  </p>
                </div>
              </div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-mono text-sm text-accent hover:text-accent-glow transition-colors duration-200"
              >
                {siteConfig.email}
              </a>
            </div>

            <div className="p-8 rounded-xl border border-rule bg-bg-surface">
              <h3 className="font-mono text-xs text-ink-muted uppercase tracking-widest mb-6">
                {siteConfig.contact?.socialsCard?.heading || "Find us online"}
              </h3>
              <div className="flex gap-4">
                {siteConfig.socials.github && (
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-bg border border-rule text-ink-muted hover:text-accent hover:border-accent transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1"
                    aria-label="GitHub"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-ink-muted"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 7.369 6.598 9.212.533.293.695-.143.695-.575 0-.282-.03-1.062-.03-1.333-.916-.723-1.489-1.46-1.489-2.169 0-.706.273-1.035.729-1.316-2.097-.576-1.588-1.51-1.588-2.737 0-1.314.463-2.097.937-2.573-.123-.117-.246-.233-.368-.343.618 1.293-.813 2.308 1.815.688.165 1.368.082 1.657.082.29 0 .578-.05 1.127-.16 1.06.096 1.947.45 2.308 1.08-.283.208-.37.414-.37.877 0 .39.128.76.36 1.146 1.804-.41 1.76-1.273 2.418-1.273 3.174 0 1.018.322 1.894.73 2.594-.067.1-.117.218-.177.333 2.332 1.987-.628 3.256-1.515 3.256-3.613a7.39 7.39 0 0 0-1.521-2.408C12 15.285 8.523 13 5 13 2.477 13 0 11.523 0 9c0-1.222.45-2.19 1.178-2.95.325-.357.697-.61 1.158-.773 1.555-.41 2.177.3 3.583 1.238 3.583 3.685a7.37 7.37 0 0 0 1.523 2.408C12 18.717 15.523 21 18 21c2.18 0 3.656-1.03 4.533-2.33.388-.317.73-.588.73-.96 0-.217-.01-.436-.017-.655 5.564 2.72 6.518 5.853 6.737 5.948-.027.178-.07.35-.07.555 0 1.814-1.236 3.283-3.47 3.283-1.662 0-3.06-1.08-3.06-3.283a7.39 7.39 0 0 0-1.397-2.022 7.35 7.35 0 0 0-1.586-1.042 7.34 7.34 0 0 0-1.36 1.36 7.33 7.33 0 0 0-.39 1.983c0 1.018.332 1.966.812 2.725 1.216 1.83 3.23 3.06 5.737 3.06 2.314 0 3.666-1.11 3.666-3.337a8.89 8.89 0 0 0-.258-2.315 8.88 8.89 0 0 0-.635-2.058 8.87 8.87 0 0 0-.25-2.137c0-1.23.165-2.35.463-3.356 1.062-.676 2.28-1.847 2.883-2.883.342-.582.517-1.262.517-1.96 0-1.018-.332-1.966-.812-2.725-1.806-2.177-3.756-3.057-5.217-3.856-.674-.47-1.35-.667-2.048-.667-.695 0-1.37.133-2.01.38-.638.247-1.262.48-1.96.667-.701.185-1.39.33-2.04.463-.65.128-1.31.188-1.95.188-.681 0-1.348-.07-1.987-.208-1.16-.54-1.91-1.41-1.91-2.785a5.07 5.07 0 0 0-1.088-2.895c-.17-.698-.27-1.436-.27-2.185 0-2.058 1.43-3.283 3.572-3.283 1.15 0 2.31.513 3.167 1.377 1.514 1.514 1.514 3.973 0 5.483-.9 7.267-2.318 1.217-1.227 1.82-2.76 1.82-4.415 0-1.33-.26-2.53-.76-3.577-.61-.897-1.61-1.43-2.597-1.43-1.018 0-2.036.06-3.01.167-2.13.24-3.63.895-4.653 2.37-1.41 2.88-2.67 3.96-3.96 1.08-1.28 1.62-2.93 1.62-4.68 0-1.41-.26-2.71-.76-3.961-.61-1.31-.817-2.51-.817-3.885 0-1.41.25-2.68.74-3.887 1.018-2.35 2.475-3.583 4.815-3.583 2.19 0 4.28.88 5.88 2.366a4.71 4.71 0 0 1 .6 1.818 4.63 4.63 0 0 1-.16 1.378 4.57 4.57 0 0 1-.657.518 4.47 4.47 0 0 1-.51.288 4.33 4.33 0 0 1-.288.1 4.21 4.21 0 0 1-.1.118 4.11 4.11 0 0 1-.05.077 4.01 4.01 0 0 1-.02.03 3.91 3.91 0 0 1-.01.013 3.81 3.81 0 0 1-.004.003 3.71 3.71 0 0 1-.001.001 3.61 3.61 0 0 1-.001.001 3.51 3.51 0 0 1-.001.001Zm-1.53 5.388-5.03 3.805.048.054 4.95-3.72-4.928-3.66.06-.058Zm13.035-.917-4.958 3.71.048.054 4.928-3.716-4.954-3.72Zm-13.035.917 5.03-3.806-.048-.054-4.946 3.718 4.952 3.72Z"/>
                    </svg>
                  </a>
                )}
                {siteConfig.socials.github && (
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-bg border border-rule text-ink-muted hover:text-accent hover:border-accent transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1"
                    aria-label="GitHub"
                  >
                    GitHub
                  </a>
                )}
                {siteConfig.socials.linkedin && (
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-bg border border-rule text-ink-muted hover:text-accent hover:border-accent transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1"
                    aria-label="LinkedIn"
                  >
                    LinkedIn
                  </a>
                )}
                {siteConfig.socials.instagram && (
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-bg border border-rule text-ink-muted hover:text-accent hover:border-accent transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1"
                    aria-label="Instagram"
                  >
                    Instagram
                  </a>
                )}
                {siteConfig.socials.discord && (
                  <a
                    href={siteConfig.socials.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-bg border border-rule text-ink-muted hover:text-accent hover:border-accent transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-1"
                    aria-label="Discord"
                  >
                    Discord
                  </a>
                )}
              </div>
            </div>

            <div className="p-8 rounded-xl border border-rule bg-bg-surface">
              <h3 className="font-mono text-xs text-ink-muted uppercase tracking-widest mb-4">
                Where we meet
              </h3>
              <div className="flex items-start gap-3">
                <Phone size={20} className="text-accent mt-0.5" />
                <p className="text-sm font-body text-ink-muted leading-relaxed">
                  Model Engineering College<br />
                  CS Building, Room 204<br />
                  Thursdays, 5:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
