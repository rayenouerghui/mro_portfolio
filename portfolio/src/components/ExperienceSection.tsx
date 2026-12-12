import { useEffect, useRef, useState } from "react";
import { Briefcase, CheckCircle, Certificate, CalendarBlank } from "@phosphor-icons/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Works with hex, hsl(), rgb() or any other valid CSS colour. */
const tint = (color: string, percent: number) =>
  `color-mix(in srgb, ${color} ${percent}%, transparent)`;

type WorkItem = {
  id: string;
  title: string;
  organization: string;
  logo: string;
  startDate: string;
  endDate: string | null;
  duration: string | null;
  description: string;
  highlights: readonly string[];
};

const WORK: WorkItem[] = [
  {
    id: "w2",
    title: "Software Developer — Freelance Maintenance",
    organization: "Genical",
    logo: "/genical-logo.jpeg",
    startDate: "01 Jun 2026",
    endDate: null,
    duration: "4-month development + ongoing maintenance",
    description: "Developed CandyBar, a production kiosk queue-display system that is currently in the market and deployed on Raspberry Pi Zero 2 W devices. I am continuing to support and maintain the live product under freelance collaboration with Genical.",
    highlights: [
      "Built and improved the PIN-protected web admin panel with first-login security prompts and secure logo, background, audio and font uploads",
      "Worked on customer onboarding and WiFi provisioning so newly delivered kiosks can connect to a customer's network and expose their management interface",
      "Hardened the embedded HTTP server with path containment checks and file-type allowlists",
      "Consolidated application data under one canonical directory and implemented migrations for existing installations",
      "Created a read-only device audit tool to investigate memory, swap, storage and runtime errors on deployed Raspberry Pi devices",
      "Tested changes in isolated environments and reviewed small commits before production release",
      "Currently provide ongoing freelance maintenance for the live market product, including fixes, updates and field-support improvements",
    ],
  },
  {
    id: "w1",
    title: "IT Platform Developer & Business Development",
    organization: "AIESEC in Tunisia",
    logo: "/aiesec-logo.png",
    startDate: "01 Feb 2024",
    endDate: "01 Dec 2027",
    duration: "2 years",
    description: "Developed and maintained AIESEC's digital platforms while driving business development through partner engagement and events.",
    highlights: [
      "Developed and maintained AIESEC's digital platforms and internal tools, supporting the organization's day-to-day operations",
      "Designed and built dedicated admin and member dashboards using Next.js, React, TypeScript and Tailwind CSS",
      "Engineered an exchange realisation dashboard in Google Apps Script, integrating the EXPA GraphQL API to retrieve application data",
      "Engaged with partners and presented AIESEC programs to develop new collaboration opportunities",
      "Cultivated and maintained partner relationships and contributed to lead generation",
      "Organized events to promote AIESEC programs and engage partners and participants",
    ],
  },
];

/* ── Skills data ─────────────────────────────────────── */
/* `icon` is the Devicon slug. Logos are loaded as SVGs; if one fails to load,
   a clean monogram is shown instead, so nothing ever renders blank. */
type Skill = { name: string; icon: string };
type SkillCat = { label: string; accent: string; skills: Skill[] };

const SKILL_CATS: SkillCat[] = [
  {
    label: "Cloud Platforms", accent: "hsl(36,100%,52%)",
    skills: [
      { name: "AWS", icon: "amazonwebservices" },
      { name: "OCI", icon: "oracle" },
      { name: "Azure", icon: "azure" },
      { name: "Linux", icon: "linux" },
    ],
  },
  {
    label: "Infrastructure as Code", accent: "hsl(270,60%,70%)",
    skills: [
      { name: "Terraform", icon: "terraform" },
      { name: "Ansible", icon: "ansible" },
      { name: "CloudFormation", icon: "amazonwebservices" },
      { name: "Pulumi", icon: "pulumi" },
    ],
  },
  {
    label: "Containers & Orchestration", accent: "hsl(200,80%,55%)",
    skills: [
      { name: "Docker", icon: "docker" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "Helm", icon: "helm" },
      { name: "Podman", icon: "podman" },
    ],
  },
  {
    label: "CI/CD & Automation", accent: "hsl(182,66%,54%)",
    skills: [
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Jenkins", icon: "jenkins" },
      { name: "GitLab CI", icon: "gitlab" },
      { name: "ArgoCD", icon: "argocd" },
    ],
  },
  {
    label: "Monitoring & Observability", accent: "hsl(144,45%,48%)",
    skills: [
      { name: "Prometheus", icon: "prometheus" },
      { name: "Grafana", icon: "grafana" },
      { name: "ELK Stack", icon: "elasticsearch" },
      { name: "Datadog", icon: "datadog" },
    ],
  },
  {
    label: "Languages & Scripting", accent: "hsl(216,97%,60%)",
    skills: [
      { name: "Python", icon: "python" },
      { name: "Bash", icon: "bash" },
      { name: "PHP", icon: "php" },
      { name: "JavaScript", icon: "javascript" },
    ],
  },
];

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

/* ── Product logo ────────────────────────────────────── */
const deviconUrl = (slug: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`;

function SkillLogo({ name, icon, accent }: { name: string; icon: string; accent: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      aria-hidden="true"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
      style={{
        background: failed ? tint(accent, 14) : "hsl(210,20%,95%)",
        border: failed ? `1px solid ${tint(accent, 30)}` : "1px solid hsl(210,20%,100%)",
      }}
    >
      {failed ? (
        <span className="font-mono text-xs font-bold" style={{ color: accent }}>
          {name.slice(0, 2).toUpperCase()}
        </span>
      ) : (
        <img
          src={deviconUrl(icon)}
          alt=""
          width={22}
          height={22}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-[22px] w-[22px] object-contain"
        />
      )}
    </span>
  );
}

/* ── Skill Category Card ─────────────────────────────── */
function SkillCategoryCard({ label, accent, skills }: SkillCat) {
  return (
    <article
      className="skill-card group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[color:var(--card-accent)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      style={
        {
          "--card-accent": tint(accent, 45),
          background: "linear-gradient(180deg, hsl(210,18%,13%) 0%, hsl(210,18%,11%) 100%)",
          borderColor: "hsl(210,12%,22%)",
        } as React.CSSProperties
      }
    >
      {/* Top accent line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${tint(accent, 70)}, transparent)` }}
      />

      <h4 className="mb-5 flex items-center gap-3 font-serif text-base font-semibold text-foreground">
        <span aria-hidden="true" className="h-5 w-1 rounded-full" style={{ background: accent }} />
        {label}
      </h4>

      <ul className="flex flex-wrap gap-2.5">
        {skills.map((s) => (
          <li
            key={s.name}
            className="flex items-center gap-2.5 rounded-xl py-1.5 pl-1.5 pr-3.5"
            style={{ background: "hsl(210,18%,15%)", border: "1px solid hsl(210,12%,21%)" }}
          >
            <SkillLogo name={s.name} icon={s.icon} accent={accent} />
            <span className="font-sans text-sm font-medium text-gray-200">{s.name}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ── Timeline Node ───────────────────────────────────── */
function TimelineNode({ exp }: { exp: WorkItem }) {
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
        className="p-6 sm:p-7 rounded-2xl border transition-all duration-300"
        style={{
          background: "hsl(210,18%,12%)",
          borderColor: hovered ? "hsla(216,97%,60%,0.45)" : "hsl(210,12%,25%)",
          boxShadow: hovered ? "0 12px 40px hsla(216,97%,60%,0.14)" : "0 8px 24px rgba(0,0,0,0.12)",
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-5 mb-6">
          <div className="flex min-w-0 items-start gap-4 sm:gap-5">
            <div
              className="flex h-16 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border sm:h-20 sm:w-32"
              style={{ background: "hsl(210,20%,97%)", borderColor: "hsl(210,12%,82%)" }}
            >
              <img
                src={exp.logo}
                alt={`${exp.organization} logo`}
                className="h-full w-full object-contain p-2"
                loading="eager"
              />
            </div>
            <div className="min-w-0">
              <h4 className="font-serif text-xl sm:text-2xl font-bold leading-tight text-white">{exp.title}</h4>
              <p className="mt-2 font-sans text-base font-semibold" style={{ color: "hsl(216,97%,60%)" }}>{exp.organization}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-mono"
              style={{ background: "hsl(210,12%,18%)", border: "1px solid hsl(210,12%,22%)", color: "hsl(210,10%,72%)" }}
            >
              <CalendarBlank size={14} aria-hidden="true" />
              {exp.startDate} — {exp.endDate ?? "Present"}
            </span>
            {exp.duration && (
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-mono font-semibold"
                style={{ background: "hsla(216,97%,60%,0.1)", border: "1px solid hsla(216,97%,60%,0.35)", color: "hsl(216,97%,68%)" }}
              >
                {exp.duration}
              </span>
            )}
            {isCurrent && (
              <span
                className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold"
                style={{ background: "hsla(144,45%,48%,0.12)", border: "1px solid hsla(144,45%,48%,0.45)", color: "hsl(144,45%,48%)" }}
              >
                <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: "hsl(144,45%,48%)" }} />
                Current
              </span>
            )}
          </div>
        </div>

        <div className="mb-6 border-t pt-5" style={{ borderColor: "hsl(210,12%,21%)" }}>
          <p className="font-sans text-[14px] leading-[1.75] text-gray-300 sm:text-[15px]">{exp.description}</p>
        </div>
        {exp.highlights && exp.highlights.length > 0 && (
          <div>
            <h5 className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-500">Key Responsibilities</h5>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {exp.highlights.map((h, i) => (
                <li
                  key={i}
                  className="flex min-h-[72px] items-start gap-2.5 rounded-lg border px-3.5 py-3 text-[13.5px] leading-[1.65] text-gray-300 sm:text-[14px]"
                  style={{ borderColor: "hsl(210,12%,22%)", background: "hsl(210,18%,11%)" }}
                >
                  <span
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: i < 3 ? "hsl(216,97%,60%)" : "hsl(182,66%,54%)" }}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── ExperienceSection ───────────────────────────────── */
export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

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
        <div className="mx-auto mb-20 max-w-6xl">
          <SubHeader icon={Briefcase} label="Professional Experience" accent="hsl(216,97%,60%)" />
          <div className="relative mt-8">
            <div className="absolute left-5 top-0 bottom-0 w-px"
              style={{ background: "linear-gradient(to bottom, hsla(216,97%,60%,0.44), hsla(182,66%,54%,0.44), transparent)" }} />
            <div className="flex flex-col gap-6">
              {WORK.map((exp) => <TimelineNode key={exp.id} exp={exp} />)}
            </div>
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
      <h3 className="font-serif font-semibold text-foreground text-[16.2px]">{label}</h3>
    </div>
  );
}