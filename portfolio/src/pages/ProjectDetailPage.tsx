import { Fragment, useEffect, useLayoutEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowSquareOut,
  GithubLogo,
  Play,
} from "@phosphor-icons/react";
import NavBar from "../components/NavBar";
import { PROJECTS } from "../data/projects";
import type { ProjectLanguage } from "../types";

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

const DEFAULT_ACCENT = "hsl(182,66%,54%)";

const CATEGORY_COLOR: Record<string, string> = {
  "Delivery Platform": "hsl(216,97%,60%)",
  "E-commerce Platform": "hsl(270,60%,70%)",
  "2D Game": "hsl(144,45%,48%)",
  "Embedded System": "hsl(36,100%,52%)",
  "Analytics Dashboard": "hsl(182,66%,54%)",
  "Operating System": "hsl(144,45%,48%)",
  "CI/CD Platform": "hsl(216,97%,60%)",
};

/** Works with hex, hsl(), rgb() or any other valid CSS colour. */
const tint = (color: string, percent: number) =>
  `color-mix(in srgb, ${color} ${percent}%, transparent)`;

/** Detects links that point to a video rather than a live site. */
function isVideoUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const { hostname, pathname } = new URL(url);
    const host = hostname.replace(/^www\./, "");
    if (["youtube.com", "youtu.be", "vimeo.com", "loom.com"].includes(host)) return true;
    if (host === "drive.google.com" && pathname.startsWith("/file/")) return true;
    return false;
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------------------- */
/*  Lightweight markdown renderer (no extra dependencies)                     */
/*  Supports: ## / ### headings, bullet + numbered lists, fenced code blocks, */
/*  **bold**, `inline code`, [links](https://...)                             */
/* -------------------------------------------------------------------------- */

const INLINE_PATTERN = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

function renderInline(text: string): ReactNode[] {
  return text.split(INLINE_PATTERN).map((part, i) => {
    if (!part) return null;

    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded px-1.5 py-0.5 font-mono text-[0.85em] text-gray-200"
          style={{ background: "hsl(210,18%,16%)", border: "1px solid hsl(210,12%,24%)" }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }

    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link && /^(https?:|mailto:)/i.test(link[2])) {
      return (
        <a
          key={i}
          href={link[2]}
          target="_blank"
          rel="noreferrer noopener"
          className="underline underline-offset-4 decoration-[color:var(--accent-40)] hover:decoration-[color:var(--accent)] hover:text-[color:var(--accent)] transition-colors"
        >
          {link[1]}
        </a>
      );
    }

    return <Fragment key={i}>{part}</Fragment>;
  });
}

function headingSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "section";
}

function renderContent(source: string): ReactNode[] {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Blank line
    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        code.push(lines[i]);
        i++;
      }
      i++; // closing fence
      blocks.push(
        <pre
          key={key++}
          className="my-5 overflow-x-auto rounded-lg p-4 font-mono text-[13px] leading-relaxed text-gray-300"
          style={{ background: "hsl(210,22%,10%)", border: "1px solid hsl(210,12%,20%)" }}
        >
          <code>{code.join("\n")}</code>
        </pre>
      );
      continue;
    }

    // Headings
    if (trimmed.startsWith("### ")) {
      blocks.push(
        <h3
          key={key++}
          id={headingSlug(trimmed.slice(4))}
          className="mt-10 mb-4 scroll-mt-28 font-serif text-[22px] font-bold text-white sm:text-2xl"
        >
          {renderInline(trimmed.slice(4))}
        </h3>
      );
      i++;
      continue;
    }
    if (trimmed.startsWith("## ")) {
      blocks.push(
        <h2
          key={key++}
          id={headingSlug(trimmed.slice(3))}
          className="mt-14 mb-6 scroll-mt-28 flex items-center gap-3 border-t pt-8 font-serif text-2xl sm:text-3xl font-bold text-foreground"
          style={{ borderColor: "hsl(210,12%,20%)" }}
        >
          <span
            aria-hidden="true"
            className="h-7 w-1 shrink-0 rounded-full"
            style={{ background: "var(--accent)" }}
          />
          {renderInline(trimmed.slice(3))}
        </h2>
      );
      i++;
      continue;
    }

    // Bullet list (group consecutive items)
    if (/^[-*] /.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*] /.test(lines[i].trim())) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <ul key={key++} className="my-5 grid gap-3 sm:grid-cols-2">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-xl border px-4 py-4 text-[16px] leading-[1.7] text-gray-200"
              style={{ borderColor: "hsl(210,12%,21%)", background: "hsl(210,18%,11%)" }}
            >
              <span
                aria-hidden="true"
                className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full"
                style={{ background: "var(--accent)" }}
              />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Numbered list
    if (/^\d+\.\s/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ""));
        i++;
      }
      blocks.push(
        <ol key={key++} className="my-4 space-y-2.5">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-base leading-[1.75] text-gray-200">
              <span
                aria-hidden="true"
                className="mt-[0.2em] flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold"
                style={{ background: "var(--accent-15)", color: "var(--accent)" }}
              >
                {idx + 1}
              </span>
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Markdown image
    const image = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (image) {
      blocks.push(
        <figure key={key++} className="my-8 overflow-hidden rounded-2xl border shadow-2xl shadow-black/10" style={{ borderColor: "hsl(210,12%,24%)", background: "hsl(210,18%,12%)" }}>
          <img
            src={image[2]}
            alt={image[1]}
            className="block max-h-[620px] w-full object-contain"
            loading="lazy"
          />
          {image[1] && (
            <figcaption className="px-5 py-3.5 text-center text-sm font-medium text-gray-300" style={{ borderTop: "1px solid hsl(210,12%,22%)" }}>
              {image[1]}
            </figcaption>
          )}
        </figure>
      );
      i++;
      continue;
    }

    // Paragraph
    blocks.push(
      <p key={key++} className="my-4 text-[16px] leading-[1.9] text-gray-200 sm:text-[17px]">
        {renderInline(trimmed)}
      </p>
    );
    i++;
  }

  return blocks;
}

/* -------------------------------------------------------------------------- */
/*  Language bar                                                              */
/* -------------------------------------------------------------------------- */

function LangBar({ lang, index }: { lang: ProjectLanguage; index: number }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    setWidth(0);
    const timeout = setTimeout(() => setWidth(lang.percentage), 150 + index * 80);
    return () => clearTimeout(timeout);
  }, [lang.percentage, lang.name, index]);

  // Many language colours (e.g. GitHub's) are very dark and vanish on a dark UI,
  // so lighten them for icons, text and bars while keeping the hue.
  const vivid = `color-mix(in srgb, ${lang.color} 55%, white)`;

  return (
    <div className="flex items-center gap-4 rounded-lg border p-3.5" style={{ background: "hsl(210,18%,10%)", borderColor: "hsl(210,12%,22%)" }}>
      <div
        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl"
        style={{
          background: "hsl(210,18%,14%)",
          border: "1px solid hsl(210,12%,24%)",
        }}
      >
        <i
          aria-hidden="true"
          className={`devicon-${lang.icon}-plain colored`}
          style={{ fontSize: 42, lineHeight: 1 }}
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <span className="truncate font-sans text-sm font-semibold text-gray-100">{lang.name}</span>
          <span className="shrink-0 font-mono text-xs font-semibold" style={{ color: vivid }}>
            {lang.percentage}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-label={`${lang.name} share of the codebase`}
          aria-valuenow={lang.percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 overflow-hidden rounded-full"
          style={{ background: "hsl(210,12%,20%)" }}
        >
          <div
            className="h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none"
            style={{
              width: `${width}%`,
              background: `linear-gradient(90deg, ${tint(vivid, 75)} 0%, ${vivid} 100%)`,
              boxShadow: `0 0 8px ${tint(vivid, 35)}`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const projectIndex = PROJECTS.findIndex((p) => p.id === id);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;
  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : undefined;
  const nextProject =
    projectIndex >= 0 && projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : undefined;

  const [thumbFailed, setThumbFailed] = useState(false);

  // Scroll to top before paint when the project changes
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    setThumbFailed(false);
  }, [id]);

  // Per-project document title
  useEffect(() => {
    const previous = document.title;
    document.title = project ? `${project.title} | Projects` : "Project not found";
    return () => {
      document.title = previous;
    };
  }, [project]);

  const content = useMemo(
    () => (project ? renderContent(project.detailedContent ?? "") : null),
    [project]
  );

  const sections = useMemo(() => {
    if (!project) return [];
    return Array.from(project.detailedContent.matchAll(/^##\s+(.+)$/gm), ([, title]) => ({
      title,
      id: headingSlug(title),
    }));
  }, [project]);

  const goBack = () => {
    // If the visitor arrived from inside the app, go back; otherwise go home
    if (window.history.state && window.history.state.idx > 0) navigate(-1);
    else navigate("/");
  };

  /* ---------------------------- Not found state --------------------------- */
  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <NavBar />
        <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-gray-500">404</p>
          <h1 className="font-serif text-2xl font-bold text-foreground">Project not found</h1>
          <p className="font-sans text-gray-400">
            The project you are looking for does not exist or may have been moved.
          </p>
          <Link
            to="/"
            className="mt-2 inline-flex items-center gap-2 font-sans text-sm text-tertiary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary rounded"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Back to home
          </Link>
        </main>
      </div>
    );
  }

  /* ------------------------------- Main view ------------------------------ */
  const accent = CATEGORY_COLOR[project.category] ?? DEFAULT_ACCENT;
  const isVideoDemo = isVideoUrl(project.liveDemoUrl);

  const cssVars = {
    "--accent": accent,
    "--accent-15": tint(accent, 15),
    "--accent-40": tint(accent, 40),
  } as React.CSSProperties;

  const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(210,29%,8%)]";

  return (
    <div className="min-h-screen bg-background" style={cssVars}>
      <NavBar />

      <main className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8">
        {/* Back */}
        <button
          type="button"
          onClick={goBack}
          className={`mb-10 inline-flex items-center gap-2 rounded font-sans text-sm text-[hsl(210,10%,55%)] transition-colors hover:text-[color:var(--accent)] ${focusRing}`}
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to projects
        </button>

        {/* Header */}
        <header className="mb-10">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span
              className="rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em]"
              style={{ borderColor: `${accent}55`, background: `${accent}12`, color: accent }}
            >
              {project.category}
            </span>
            <span className="font-mono text-xs text-gray-500">Project {String(projectIndex + 1).padStart(2, "0")}</span>
          </div>

          <h1
            className="font-serif font-bold text-foreground"
            style={{ fontSize: "clamp(2rem,4.5vw,3.25rem)", letterSpacing: "-0.025em", lineHeight: 1.15 }}
          >
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl font-sans text-lg leading-[1.8] text-gray-200">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className="rounded-lg border px-3 py-2 font-mono text-[11px] text-gray-400" style={{ borderColor: "hsl(210,12%,23%)", background: "hsl(210,18%,11%)" }}>
              {project.languages.length} technologies
            </span>
            <span className="rounded-lg border px-3 py-2 font-mono text-[11px] text-gray-400" style={{ borderColor: "hsl(210,12%,23%)", background: "hsl(210,18%,11%)" }}>
              Added {new Date(`${project.createdAt}T00:00:00`).toLocaleDateString(undefined, { month: "short", year: "numeric" })}
            </span>
          </div>

          {/* Actions */}
          {(project.liveDemoUrl || project.repoUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 font-sans text-sm font-semibold transition-transform hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100 ${focusRing}`}
                  style={{ background: accent, color: "hsl(210,29%,8%)" }}
                >
                  {isVideoDemo ? (
                    <Play size={16} weight="fill" aria-hidden="true" />
                  ) : (
                    <ArrowSquareOut size={16} aria-hidden="true" />
                  )}
                  {isVideoDemo ? "Watch demo" : "Live demo"}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={`inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 font-sans text-sm font-medium text-[hsl(210,17%,90%)] transition-all hover:border-[color:var(--accent)] motion-reduce:transition-none ${focusRing}`}
                  style={{ borderColor: tint(accent, 27), background: "hsl(210,18%,15%)" }}
                >
                  <GithubLogo size={16} aria-hidden="true" /> View on GitHub
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          )}
        </header>

        {/* Thumbnail */}
        {project.thumbnailUrl && !thumbFailed && (
          <figure
            className="mb-10 overflow-hidden rounded-xl border"
            style={{ borderColor: tint(accent, 19), background: "hsl(210,18%,12%)" }}
          >
            <img
              src={project.thumbnailUrl}
              alt={`Preview of the ${project.title} project`}
              width={1200}
              height={675}
              loading="eager"
              decoding="async"
              onError={() => setThumbFailed(true)}
              className="aspect-video w-full object-cover"
            />
          </figure>
        )}

        {/* Tech stack */}
        {project.languages && project.languages.length > 0 && (
          <section
            aria-labelledby="tech-stack-heading"
            className="mb-12 rounded-xl border p-6 sm:p-7"
            style={{ background: "hsl(210,18%,12%)", borderColor: tint(accent, 13) }}
          >
            <h2
              id="tech-stack-heading"
              className="mb-6 flex items-center font-mono text-xs uppercase tracking-widest"
              style={{ color: accent }}
            >
              <span>Technology Stack</span>
              <span className="ml-auto font-mono text-[10px] text-gray-500">Core tools</span>
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.languages.map((lang, i) => (
                <LangBar key={`${project.id}-${lang.name}`} lang={lang} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* Divider */}
        <hr className="mb-8 border-0 h-px" style={{ background: "hsl(210,12%,20%)" }} />

        {/* Detailed content */}
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
          <article className="min-w-0 max-w-4xl">{content}</article>

          {sections.length > 0 && (
            <aside className="hidden lg:block">
              <nav
                aria-label="Project sections"
                className="sticky top-28 rounded-xl border p-5"
                style={{ background: "hsl(210,18%,11%)", borderColor: "hsl(210,12%,22%)" }}
              >
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-gray-500">On this page</p>
                <div className="flex flex-col gap-1">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="rounded-md px-3 py-2.5 text-[15px] leading-snug text-gray-300 transition-colors hover:bg-[hsl(210,18%,15%)] hover:text-white"
                    >
                      {section.title}
                    </a>
                  ))}
                </div>
              </nav>
            </aside>
          )}
        </div>

        {/* Prev / next */}
        {(prevProject || nextProject) && (
          <nav
            aria-label="More projects"
            className="mt-20 grid gap-4 border-t pt-10 sm:grid-cols-2"
            style={{ borderColor: "hsl(210,12%,20%)" }}
          >
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.id}`}
                className={`group rounded-xl border p-5 transition-colors hover:border-[color:var(--accent)] ${focusRing}`}
                style={{ borderColor: "hsl(210,12%,20%)", background: "hsl(210,18%,12%)" }}
              >
                <span className="mb-1 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-gray-500">
                  <ArrowLeft size={12} aria-hidden="true" /> Previous
                </span>
                <span className="font-serif text-base font-semibold text-foreground group-hover:text-[color:var(--accent)] transition-colors">
                  {prevProject.title}
                </span>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.id}`}
                className={`group rounded-xl border p-5 text-left transition-colors hover:border-[color:var(--accent)] sm:text-right ${focusRing}`}
                style={{ borderColor: "hsl(210,12%,20%)", background: "hsl(210,18%,12%)" }}
              >
                <span className="mb-1 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-gray-500 sm:justify-end">
                  Next <ArrowRight size={12} aria-hidden="true" />
                </span>
                <span className="font-serif text-base font-semibold text-foreground group-hover:text-[color:var(--accent)] transition-colors">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </main>
    </div>
  );
}