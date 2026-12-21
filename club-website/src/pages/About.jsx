import { Code2, Zap, GitBranch, Users, CheckCircle2 } from "lucide-react";
import { useData } from "../context/DataContext";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import ParticleNetwork from "../components/webgl/ParticleNetwork";

const pillarIcons = [Code2, Zap, GitBranch, Users];

const defaultBenefits = [
  "Build a portfolio of real shipped projects — not just coursework.",
  "Get a ready-made hackathon team and mentorship before the event starts.",
  "Develop collaboration skills through actual open-source workflows.",
  "Access a network of alumni in software, research, and startups.",
];

export default function About() {
  const { siteConfig } = useData();

  const pillars = siteConfig.about?.pillars?.length
    ? siteConfig.about.pillars.map((p, idx) => ({
        ...p,
        icon: pillarIcons[idx % pillarIcons.length],
      }))
    : [
        { icon: Code2, title: "Workshops", description: "Hands-on sessions..." },
        { icon: Zap, title: "Hackathons", description: "Semester-flagship..." },
        { icon: GitBranch, title: "Open-Source Projects", description: "Club-maintained..." },
        { icon: Users, title: "Peer Mentorship", description: "Senior members..." },
      ];

  const benefits = siteConfig.about?.whyJoin?.benefits?.length
    ? siteConfig.about.whyJoin.benefits
    : defaultBenefits;

  return (
    <>
      <section className="py-20 md:py-32 border-b border-rule relative overflow-hidden">
        <ParticleNetwork pointCount={60} className="absolute inset-0 z-0 opacity-30" />
        <Container className="relative z-10">
          <p className="font-mono text-xs text-ink-muted uppercase tracking-widest mb-4">
            {siteConfig.about?.header?.badge || "About"}
          </p>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-ink tracking-tight leading-[1.08] mb-8 max-w-3xl">
            {siteConfig.about?.header?.heading || "Who we are"}
          </h1>
          <div className="max-w-2xl space-y-6">
            {siteConfig.about?.header?.paragraph1 && (
              <p className="text-base font-body text-ink-muted leading-relaxed">
                {siteConfig.about.header.paragraph1}
              </p>
            )}
            {siteConfig.about?.header?.paragraph2 && (
              <p className="text-base font-body text-ink-muted leading-relaxed">
                {siteConfig.about.header.paragraph2}
              </p>
            )}
            {siteConfig.about?.header?.paragraph3 && (
              <p className="text-base font-body text-ink-muted leading-relaxed">
                {siteConfig.about.header.paragraph3}
              </p>
            )}
          </div>
        </Container>
      </section>

      {/* ── What we do ── */}
      <section className="py-16 md:py-24 bg-bg-surface/40 border-b border-rule">
        <Container>
          <SectionHeading
            title={siteConfig.about?.pillarsSection?.title || "What we do"}
            subtitle={siteConfig.about?.pillarsSection?.subtitle || "Four pillars that form the backbone of everything we run."}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="border border-rule rounded-xl p-8 card-lift group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-1 h-full bg-accent scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-6">
                  <Icon size={20} className="text-accent" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-display font-semibold text-ink mb-3">
                  {title}
                </h3>
                <p className="text-base font-body text-ink-muted leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Why join ── */}
      <section className="py-16 md:py-24 border-b border-rule">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                title={siteConfig.about?.whyJoin?.title || "Why join?"}
                subtitle={siteConfig.about?.whyJoin?.subtitle || "The practical case for spending time here."}
              />
              <ul className="space-y-5">
                {benefits.map((benefit, _idx) => (
                  <li key={benefit} className="flex items-start gap-4 reveal reveal-delay-100">
                    <CheckCircle2
                      size={20}
                      className="text-signal flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-base font-body text-ink-muted leading-relaxed">
                      {benefit}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Founding blurb */}
            <div className="border border-rule rounded-xl p-8 bg-bg-surface/50">
              <p className="font-mono text-xs text-ink-muted uppercase tracking-widest mb-3">
                {siteConfig.about?.founding?.header || `Established ${siteConfig.foundingYear}`}
              </p>
              <p className="text-base font-body text-ink-muted leading-relaxed mb-6">
                {siteConfig.about?.founding?.description || `The club was founded in ${siteConfig.foundingYear}...`}
              </p>
              <div className="pt-6 border-t border-rule">
                <p className="font-mono text-xs text-ink-muted">
                  {new Date().getFullYear() - siteConfig.foundingYear} years and counting.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
