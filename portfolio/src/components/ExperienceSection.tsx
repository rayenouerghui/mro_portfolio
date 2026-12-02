import { useEffect, useMemo, useRef, useState } from "react";
import {
  Briefcase,
  CheckCircle,
  Certificate,
  CalendarBlank,
  Cloud,
  TreeStructure,
  Cube,
  GitBranch,
  Pulse,
  Terminal,
} from "@phosphor-icons/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Works with hex, hsl(), rgb() or any other valid CSS colour. */
const tint = (color: string, percent: number) =>
  `color-mix(in srgb, ${color} ${percent}%, transparent)`;

const WORK = [
  {
    id: "w1", title: "Partnership & Business Development", organization: "AIESEC in Tunisia",
    startDate: "2022", endDate: null,
    description: "Led international partnership development to support global internship and exchange opportunities for Tunisian youth.",
    highlights: [
      "Built and maintained strong relationships with international and local partners to expand global exchange opportunities",
      "Coordinated stakeholders across countries to deliver a high-quality customer experience throughout the exchange lifecycle",
      "Conducted market research and data analysis to evaluate program performance and identify growth opportunities",
      "Supported sales and business development by presenting AIESEC programs, negotiating partnerships, and contributing to lead generation",
    ],
  },
] as const;

/* ── Skills data ─────────────────────────────────────── */
/* `pct` is kept as your self-assessment; it is converted to a level below.  */
type SkillCat = {
  label: string;
  accent: string;
  icon: React.ElementType;
  skills: { name: string; pct: number }[];
};

const SKILL_CATS: SkillCat[] = [
  { label: "Cloud Platforms",            accent: "hsl(36,100%,52%)",  icon: Cloud,         skills: [{ name: "AWS", pct: 75 }, { name: "OCI", pct: 85 }, { name: "Azure", pct: 60 }, { name: "Linux", pct: 88 }] },
  { label: "Infrastructure as Code",     accent: "hsl(270,60%,70%)",  icon: TreeStructure, skills: [{ name: "Terraform", pct: 78 }, { name: "Ansible", pct: 70 }, { name: "CloudFormation", pct: 65 }, { name: "Pulumi", pct: 55 }] },
  { label: "Containers & Orchestration", accent: "hsl(200,80%,55%)",  icon: Cube,          skills: [{ name: "Docker", pct: 88 }, { name: "Kubernetes", pct: 80 }, { name: "Helm", pct: 72 }, { name: "Podman", pct: 65 }] },
  { label: "CI/CD & Automation",         accent: "hsl(182,66%,54%)",  icon: GitBranch,     skills: [{ name: "GitHub Actions", pct: 85 }, { name: "Jenkins", pct: 75 }, { name: "GitLab CI", pct: 72 }, { name: "ArgoCD", pct: 68 }] },
  { label: "Monitoring & Observability", accent: "hsl(144,45%,48%)",  icon: Pulse,         skills: [{ name: "Prometheus", pct: 75 }, { name: "Grafana", pct: 78 }, { name: "ELK Stack", pct: 68 }, { name: "Datadog", pct: 60 }] },
  { label: "Languages & Scripting",      accent: "hsl(216,97%,60%)",  icon: Terminal,      skills: [{ name: "Python", pct: 82 }, { name: "Bash", pct: 88 }, { name: "PHP", pct: 75 }, { name: "JavaScript", pct: 70 }] },
];

const LEVELS = [
  { min: 85, label: "Advanced",     segments: 4 },
  { min: 70, label: "Proficient",   segments: 3 },
  { min: 60, label: "Intermediate", segments: 2 },
  { min: 0,  label: "Familiar",     segments: 1 },
] as const;

const levelFor = (pct: number) => LEVELS.find((l) => pct >= l.min) ?? LEVELS[LEVELS.length - 1];

const CERTS = [
  {
    title: "OCI Foundations Associate",
    org: "Oracle Cloud Infrastructure",
    accent: "hsl(14,100%,55%)",
    image: "/oracle-foundation-associate.png",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=6567366FDCF5B2CDDDB16925A40E8994DB3CECE8B51AFCCAD2E0FE0F8552B5B9",
  },
  {
    title: "OCI Architect Associate",
    org: "Oracle Cloud Infrastructure",
    accent: "hsl(14,100%,55%)",
    image: "/oracle-architect-associate.png",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=94C5CE952D0006A2F54EC995C77D9839BA86B9A28EE1A6B3B7F75F5F34C1C3CD",
  },
  {
    title: "AWS Cloud Practitioner Quest",
    org: "Amazon Web Services (AWS)",
    accent: "hsl(36,100%,52%)",
    image: "/aws-cloud-practitioner-quest.png",
    url: "https://www.credly.com/badges/e25c2bf9-abe0-4217-b5b1-61883a7edbf9/public_url",
  },
];

/* ── Level indicator (segmented meter) ───────────────── */
function LevelMeter({ pct, accent }: { pct: number; accent: string }) {
  const level = levelFor(pct);
  return (
    <span
      role="img"
      aria-label={`${level.label} level`}
      title={level.label}
      className="flex shrink-0 items-center gap-1"
    >
      {LEVELS.map((_, i) => (
        <span
          key={i}
          className="h-1.5 w-4 rounded-full"
          style={{
            background: i < level.segments ? accent : "hsl(210,12%,22%)",
            boxShadow: i < level.segments ? `0 0 6px ${tint(accent, 40)}` : "none",
          }}
        />
      ))}
    </span>
  );
}

/* ── Skill Category Card ─────────────────────────────── */
function SkillCategoryCard({ label, accent, icon: Icon, skills }: SkillCat) {
  const sorted = useMemo(() => [...skills].sort((a, b) => b.pct - a.pct), [skills]);

  return (
    <article
      className="skill-card group relative flex flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--card-accent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      style={
        {
          "--card-accent": tint(accent, 45),
          background: "linear-gradient(180deg, hsl(210,18%,13%) 0%, hsl(210,18%,11%) 100%)",
          borderColor: "hsl(210,12%,22%)",
        } as React.CSSProperties
      }
    >
      {/* Soft accent glow in the corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-60 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(circle, ${tint(accent, 16)} 0%, transparent 70%)` }}
      />

      {/* Header */}
      <header className="relative mb-5 flex items-center gap-3.5">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
          style={{ background: tint(accent, 13), border: `1px solid ${tint(accent, 30)}` }}
        >
          <Icon size={22} weight="duotone" aria-hidden="true" style={{ color: accent }} />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-serif text-base font-semibold leading-snug text-foreground">{label}</h4>
          <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-gray-500">
            {skills.length} tools
          </p>
        </div>
      </header>

      <div className="relative mb-4 h-px" style={{ background: "hsl(210,12%,20%)" }} />

      {/* Skills */}
      <ul className="relative flex flex-col gap-2">
        {sorted.map((s) => (
          <li
            key={s.name}
            className="flex items-center justify-between gap-4 rounded-lg px-3.5 py-2.5 transition-colors"
            style={{ background: "hsl(210,18%,15%)", border: "1px solid hsl(210,12%,19%)" }}
          >
            <span className="font-sans text-sm font-medium text-gray-200">{s.name}</span>
            <LevelMeter pct={s.pct} accent={accent} />
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ── Legend ──────────────────────────────────────────── */
function SkillsLegend() {
  return (
    <ul
      aria-label="Proficiency levels"
      className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-gray-400"
    >
      {LEVELS.map((l) => (
        <li key={l.label} className="flex items-center gap-2">
          <span aria-hidden="true" className="flex gap-0.5">
            {LEVELS.map((_, i) => (
              <span
                key={i}
                className="h-1.5 w-2.5 rounded-full"
                style={{ background: i < l.segments ? "hsl(210,10%,70%)" : "hsl(210,12%,24%)" }}
              />
            ))}
          </span>
          {l.label}
        </li>
      ))}
    </ul>
  );
}

/* ── Timeline Node ───────────────────────────────────── */
function TimelineNode({ exp }: { exp: typeof WORK[0] }) {
  const [hovered, setHovered] = useState(false);
  const isCurrent = exp.endDate === null;

  return (
    <div
      className="timeline-node relative pl-14 opacity-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Dot */}
      <div
        className="absolute left-3 top-5 w-4 h-4 rounded-full border-2"
        style={{
          borderColor: "hsl(210,22%,10%)",
          background: isCurrent ? "hsl(144,45%,48%)" : "hsl(216,97%,60%)",
          boxShadow: isCurrent ? "0 0 0 3px hsla(144,45%,48%,0.3)" : "none",
        }}
      />

      <div
        className="p-5 rounded-xl border transition-all duration-300"
        style={{
          background: "hsl(210,18%,12%)",
          borderColor: hovered ? "hsla(216,97%,60%,0.35)" : "hsl(210,12%,25%)",
          boxShadow: hovered ? "0 8px 32px hsla(216,97%,60%,0.12)" : "none",
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <h4 className="font-serif font-semibold text-foreground">{exp.title}</h4>
            <p className="font-sans text-sm" style={{ color: "hsl(216,97%,60%)" }}>{exp.organization}</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span
              className="flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono"
              style={{ background: "hsl(210,12%,18%)", border: "1px solid hsl(210,12%,22%)", color: "hsl(210,10%,55%)" }}
            >
              <CalendarBlank size={12} aria-hidden="true" />
              {exp.startDate} — {exp.endDate ?? "Present"}
            </span>
            {isCurrent && (
              <span
                className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono"
                style={{ background: "hsla(144,45%,48%,0.1)", border: "1px solid hsla(144,45%,48%,0.4)", color: "hsl(144,45%,48%)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full pulse-dot" style={{ background: "hsl(144,45%,48%)" }} />
                Current
              </span>
            )}
          </div>
        </div>
        <p className="font-sans text-gray-400 text-sm leading-relaxed mb-3">{exp.description}</p>
        {exp.highlights && exp.highlights.length > 0 && (
          <ul className="flex flex-col gap-2">
            {exp.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "hsl(216,97%,60%)" }} />
                {h}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/* ── ExperienceSection ───────────────────────────────── */
export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const totalTools = SKILL_CATS.reduce((n, c) => n + c.skills.length, 0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".timeline-node").forEach((node, i) => {
        gsap.to(node, {
          opacity: 1, y: 0, duration: reduceMotion ? 0 : 0.6, ease: "power2.out", delay: reduceMotion ? 0 : i * 0.1,
          scrollTrigger: { trigger: node, start: "top 87%" },
        });
        gsap.set(node, { y: reduceMotion ? 0 : 20 });
      });

      if (!reduceMotion) {
        gsap.utils.toArray<HTMLElement>(".skill-card").forEach((card, i) => {
          gsap.from(card, {
            opacity: 0, y: 24, duration: 0.6, ease: "power2.out", delay: (i % 3) * 0.08,
            clearProps: "opacity,transform",
            scrollTrigger: { trigger: card, start: "top 90%" },
          });
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: "hsl(210,22%,10%)" }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 50% 40% at 90% 10%, hsla(270,60%,70%,0.06) 0%, transparent 70%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 40% 30% at 10% 80%, hsla(182,66%,54%,0.05) 0%, transparent 70%)" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Badge + heading */}
        <div className="flex flex-col items-center mb-16 gap-4">
          <span className="px-4 py-1.5 rounded-full border text-xs font-mono"
            style={{ borderColor: "hsla(270,60%,70%,0.4)", background: "hsla(270,60%,70%,0.1)", color: "hsl(270,60%,70%)" }}>
            My Journey
          </span>
          <h2 className="font-serif font-bold text-center" style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", letterSpacing: "-0.02em" }}>
            Experience &amp; <span className="gradient-text">Skills</span>
          </h2>
        </div>

        {/* Professional Experience */}
        <div className="mb-20">
          <SubHeader icon={Briefcase} label="Professional Experience" accent="hsl(216,97%,60%)" />
          <div className="relative mt-8">
            <div className="absolute left-5 top-0 bottom-0 w-px"
              style={{ background: "linear-gradient(to bottom, hsla(216,97%,60%,0.44), hsla(182,66%,54%,0.44), transparent)" }} />
            <div className="flex flex-col gap-6">
              {WORK.map((exp) => <TimelineNode key={exp.id} exp={exp} />)}
            </div>
          </div>
        </div>

        {/* Technical Skills */}
        <div className="mb-20">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <SubHeader icon={CheckCircle} label="Technical Skills" accent="hsl(182,66%,54%)" />
              <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-gray-400">
                {totalTools} tools across {SKILL_CATS.length} areas of cloud, infrastructure and automation,
                grouped by domain and ordered by proficiency.
              </p>
            </div>
            <SkillsLegend />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {SKILL_CATS.map((cat) => (
              <SkillCategoryCard key={cat.label} {...cat} />
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <SubHeader icon={Certificate} label="Certifications" accent="hsl(182,66%,54%)" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            {CERTS.map((c) => (
              <a
                key={c.title}
                href={c.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex flex-col items-center gap-4 p-6 rounded-xl border transition-all duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0"
                style={{
                  background: "hsl(210,18%,12%)",
                  borderColor: tint(c.accent, 19),
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = tint(c.accent, 38);
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 32px ${tint(c.accent, 10)}`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = tint(c.accent, 19);
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                {/* Badge image */}
                <div
                  className="w-42 h-42 rounded-xl flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                  style={{ background: tint(c.accent, 6), border: `1px solid ${tint(c.accent, 15)}` }}
                >
                  <img
                    src={c.image}
                    alt={c.title}
                    className="w-full h-full object-contain p-2"
                  />
                </div>
                {/* Text */}
                <div className="text-center">
                  <h4 className="font-serif font-semibold text-foreground text-sm leading-snug">{c.title}</h4>
                  <p className="font-sans text-xs text-gray-500 mt-1">{c.org}</p>
                </div>
                {/* CTA */}
                <span
                  className="mt-auto px-4 py-1.5 rounded-full text-xs font-mono font-semibold transition-all"
                  style={{ background: tint(c.accent, 8), border: `1px solid ${tint(c.accent, 25)}`, color: c.accent }}
                >
                  View Credential →
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function SubHeader({ icon: Icon, label, accent }: { icon: React.ElementType; label: string; accent: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: tint(accent, 9) }}>
        <Icon size={18} aria-hidden="true" style={{ color: accent }} />
      </div>
      <h3 className="font-serif font-semibold text-foreground text-lg">{label}</h3>
    </div>
  );
}