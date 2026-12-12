import { useEffect, useRef } from "react";
import { Briefcase, Certificate, CalendarBlank } from "@phosphor-icons/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Works with hex, hsl(), rgb() or any other valid CSS colour. */
const tint = (color: string, percent: number) =>
  `color-mix(in srgb, ${color} ${percent}%, transparent)`;

/* ── Experience data ─────────────────────────────────────
   Structure for fast scanning:
   1. role + company + dates  → "who / where / when" in 2 seconds
   2. summary                 → one sentence: what the job was
   3. tech                    → keywords recruiters (and ATS-minded eyes) look for
   4. groups of highlights    → each bullet = bold result + short detail          */

type Highlight = { lead: string; detail: string };
type HighlightGroup = { heading: string; items: readonly Highlight[] };

type WorkItem = {
  id: string;
  role: string;
  organization: string;
  employment?: string; // e.g. "Freelance"
  logo: string;
  start: string;
  end: string | null; // null = Present
  note?: string; // short extra context about the period
  summary: string;
  tech: readonly string[];
  groups: readonly HighlightGroup[];
};

const WORK: WorkItem[] = [
  {
    id: "w2",
    role: "Software Developer",
    organization: "Genical",
    employment: "Freelance",
    logo: "/genical-logo.jpeg",
    start: "Jun 2026",
    end: null,
    note: "4 months of development, now in ongoing maintenance",
    summary:
      "Built CandyBar, a kiosk queue-display system that is live in the market on Raspberry Pi Zero 2 W devices, with a custom Yocto/OpenEmbedded Linux platform, and I continue to maintain it.",
    tech: ["Yocto / OpenEmbedded", "Raspberry Pi Zero 2 W", "Embedded Linux", "WiFi provisioning", "Web admin panel"],
    groups: [
      {
        heading: "Platform engineering",
        items: [
          {
            lead: "Custom Linux image.",
            detail:
              "Built a reduced Raspberry Pi Linux platform with Yocto/OpenEmbedded, tailoring the system for CandyBar, kiosk hardware and reliable field operation.",
          },
          {
            lead: "Embedded system integration.",
            detail:
              "Integrated the kiosk application and system services into the custom operating environment.",
          },
        ],
      },
      {
        heading: "Product features",
        items: [
          {
            lead: "Secure admin panel.",
            detail:
              "PIN-protected web panel with a first-login security prompt and safe uploads for logo, background, audio and fonts.",
          },
          {
            lead: "Customer onboarding.",
            detail:
              "WiFi provisioning lets a newly delivered kiosk join the customer's network and expose its management page.",
          },
        ],
      },
      {
        heading: "Security & reliability",
        items: [
          {
            lead: "Hardened HTTP server.",
            detail: "Added path-containment checks and file-type allowlists.",
          },
          {
            lead: "Cleaner data layout.",
            detail:
              "Moved all application data into one canonical directory, with migrations for existing installations.",
          },
          {
            lead: "Device audit tool.",
            detail:
              "Read-only tool to investigate memory, swap, storage and runtime errors on deployed devices.",
          },
        ],
      },
      {
        heading: "Maintenance & delivery",
        items: [
          {
            lead: "Safe releases.",
            detail: "Changes are tested in isolated environments and shipped as small, reviewed commits.",
          },
          {
            lead: "Live product support.",
            detail: "Ongoing fixes, updates and field-support improvements.",
          },
        ],
      },
    ],
  },
  {
    id: "w1",
    role: "IT Platform Developer & Business Development",
    organization: "AIESEC in Tunisia",
    logo: "/aiesec-logo.png",
    start: "Feb 2024",
    end: null,
    note: "2-year term, ending Dec 2027",
    summary:
      "Developed and maintained AIESEC's digital platforms, and grew partnerships through partner engagement and events.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google Apps Script", "GraphQL (EXPA API)"],
    groups: [
      {
        heading: "Engineering",
        items: [
          {
            lead: "Platforms & internal tools.",
            detail: "Built and maintained the digital tools that support AIESEC's day-to-day operations.",
          },
          {
            lead: "Admin and member dashboards.",
            detail: "Designed and built with Next.js, React, TypeScript and Tailwind CSS.",
          },
          {
            lead: "Exchange realisation dashboard.",
            detail: "Google Apps Script integration with the EXPA GraphQL API to pull application data.",
          },
        ],
      },
      {
        heading: "Business development",
        items: [
          {
            lead: "Partner engagement.",
            detail: "Presented AIESEC programs to partners to open new collaboration opportunities.",
          },
          {
            lead: "Relationships & lead generation.",
            detail: "Maintained partner relationships and contributed to lead generation.",
          },
          {
            lead: "Events.",
            detail: "Organized events that promote AIESEC programs and engage partners and participants.",
          },
        ],
      },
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

/* ── Timeline card ───────────────────────────────────── */
function TimelineNode({ exp }: { exp: WorkItem }) {
  const isCurrent = exp.end === null;

  return (
    <div className="timeline-node relative pl-12 opacity-0 sm:pl-14">
      {/* Timeline dot */}
      <div
        aria-hidden="true"
        className="absolute left-3 top-8 h-4 w-4 rounded-full border-2"
        style={{
          borderColor: "hsl(210,22%,10%)",
          background: isCurrent ? "hsl(144,45%,48%)" : "hsl(216,97%,60%)",
          boxShadow: isCurrent ? "0 0 0 3px hsla(144,45%,48%,0.3)" : "none",
        }}
      />

      <article
        className="rounded-2xl border p-6 transition-colors duration-300 hover:border-[hsla(216,97%,60%,0.45)] sm:p-8"
        style={{ background: "hsl(210,18%,12%)", borderColor: "hsl(210,12%,25%)" }}
      >
        {/* 1 ─ Header: who / where / when */}
        <header className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-4 sm:gap-5">
            <div
              className="flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border sm:h-[72px] sm:w-28"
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
              <h4 className="font-serif text-xl font-bold leading-snug text-white sm:text-2xl">{exp.role}</h4>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-sans text-base">
                <span className="font-semibold" style={{ color: "hsl(216,97%,68%)" }}>
                  {exp.organization}
                </span>
                {exp.employment && (
                  <span
                    className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                    style={{
                      background: "hsl(210,12%,18%)",
                      border: "1px solid hsl(210,12%,26%)",
                      color: "hsl(210,10%,78%)",
                    }}
                  >
                    {exp.employment}
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Dates + status */}
          <div className="flex flex-col gap-1.5 sm:items-end sm:text-right">
            <p className="flex items-center gap-2 font-sans text-sm font-semibold text-gray-200">
              <CalendarBlank size={16} aria-hidden="true" />
              <span>
                {exp.start} – {exp.end ?? "Present"}
              </span>
              {isCurrent && (
                <span
                  className="flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold"
                  style={{
                    background: "hsla(144,45%,48%,0.12)",
                    border: "1px solid hsla(144,45%,48%,0.45)",
                    color: "hsl(144,50%,60%)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="pulse-dot h-1.5 w-1.5 rounded-full"
                    style={{ background: "hsl(144,45%,48%)" }}
                  />
                  Current
                </span>
              )}
            </p>
            {exp.note && <p className="max-w-[260px] font-sans text-[13px] leading-snug text-gray-400">{exp.note}</p>}
          </div>
        </header>

        {/* 2 ─ Summary: one sentence */}
        <p className="mt-6 max-w-[68ch] font-sans text-[15px] leading-[1.7] text-gray-200 sm:text-base">
          {exp.summary}
        </p>

        {/* 3 ─ Tech keywords */}
        <div className="mt-5">
          <h5 className="mb-2 font-sans text-sm font-semibold text-gray-400">Tech and tools</h5>
          <ul className="flex flex-wrap gap-2">
            {exp.tech.map((t) => (
              <li
                key={t}
                className="rounded-md px-2.5 py-1 font-sans text-[13px] font-medium"
                style={{
                  background: "hsla(216,97%,60%,0.1)",
                  border: "1px solid hsla(216,97%,60%,0.3)",
                  color: "hsl(216,97%,78%)",
                }}
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* 4 ─ Highlights, grouped by theme */}
        <div className="mt-7 divide-y" style={{ borderTop: "1px solid hsl(210,12%,22%)" }}>
          {exp.groups.map((g) => (
            <section
              key={g.heading}
              className="grid gap-3 py-5 sm:grid-cols-[170px_1fr] sm:gap-8"
              style={{ borderColor: "hsl(210,12%,22%)" }}
            >
              <h5 className="font-serif text-[15px] font-semibold text-white">{g.heading}</h5>
              <ul className="flex flex-col gap-3">
                {g.items.map((h) => (
                  <li key={h.lead} className="flex items-start gap-3 font-sans text-[14.5px] leading-[1.65]">
                    <span
                      aria-hidden="true"
                      className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: "hsl(216,97%,60%)" }}
                    />
                    <span className="max-w-[68ch] text-gray-300">
                      <strong className="font-semibold text-white">{h.lead}</strong> {h.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>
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
        gsap.set(node, { y: reduceMotion ? 0 : 20 });
        gsap.to(node, {
          opacity: 1,
          y: 0,
          duration: reduceMotion ? 0 : 0.6,
          ease: "power2.out",
          delay: reduceMotion ? 0 : i * 0.1,
          scrollTrigger: { trigger: node, start: "top 87%" },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden py-24"
      style={{ background: "hsl(210,22%,10%)" }}
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 50% 40% at 90% 10%, hsla(270,60%,70%,0.06) 0%, transparent 70%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 40% 30% at 10% 80%, hsla(182,66%,54%,0.05) 0%, transparent 70%)" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 flex flex-col items-center gap-4">
          <span
            className="rounded-full border px-4 py-1.5 font-sans text-sm"
            style={{ borderColor: "hsla(270,60%,70%,0.4)", background: "hsla(270,60%,70%,0.1)", color: "hsl(270,60%,75%)" }}
          >
            My Journey
          </span>
          <h2
            className="text-center font-serif font-bold"
            style={{ fontSize: "clamp(1.6rem,3vw,2.4rem)", letterSpacing: "-0.02em" }}
          >
            Experience &amp; <span className="gradient-text">Certifications</span>
          </h2>
        </div>

        {/* Professional Experience */}
        <div className="mx-auto mb-20 max-w-6xl">
          <SubHeader icon={Briefcase} label="Professional experience" accent="hsl(216,97%,60%)" />
          <div className="relative mt-8">
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-5 top-0 w-px"
              style={{ background: "linear-gradient(to bottom, hsla(216,97%,60%,0.44), hsla(182,66%,54%,0.44), transparent)" }}
            />
            <div className="flex flex-col gap-8">
              {WORK.map((exp) => (
                <TimelineNode key={exp.id} exp={exp} />
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <SubHeader icon={Certificate} label="Certifications" accent="hsl(182,66%,54%)" />
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CERTS.map((c) => (
              <a
                key={c.title}
                href={c.url}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex flex-col items-center gap-4 rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0"
                style={{
                  background: "hsl(210,18%,12%)",
                  borderColor: tint(c.accent, 19),
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = tint(c.accent, 38);
                  e.currentTarget.style.boxShadow = `0 8px 32px ${tint(c.accent, 10)}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = tint(c.accent, 19);
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                  style={{ background: tint(c.accent, 6), border: `1px solid ${tint(c.accent, 15)}` }}
                >
                  <img src={c.image} alt={c.title} className="h-full w-full object-contain p-2" />
                </div>
                <div className="text-center">
                  <h4 className="font-serif text-sm font-semibold leading-snug text-foreground">{c.title}</h4>
                  <p className="mt-1 font-sans text-xs text-gray-400">{c.org}</p>
                </div>
                <span
                  className="mt-auto rounded-full px-4 py-1.5 font-sans text-xs font-semibold"
                  style={{ background: tint(c.accent, 8), border: `1px solid ${tint(c.accent, 25)}`, color: c.accent }}
                >
                  View credential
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
      <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: tint(accent, 9) }}>
        <Icon size={18} aria-hidden="true" style={{ color: accent }} />
      </div>
      <h3 className="font-serif text-[17px] font-semibold text-foreground">{label}</h3>
    </div>
  );
}