import type { Metadata } from "next";
import { projects } from "@/data/site";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/Icons";

export const metadata: Metadata = { title: "Projects", description: "Things I've built." };

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" subtitle="A few things I've built, shipped, and learned from." />
      <ul className={`grid grid-cols-1 gap-4 ${projects.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {projects.map((p, i) => (
          <Section key={p.title} index={i + 1}>
            <div className="group relative flex h-full flex-col rounded-2xl border border-line p-5 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 flex-col gap-4">
                  {p.logo && (
                    // White tile so brand logos keep their colours in dark mode too.
                    <span className="flex h-12 w-fit items-center rounded-xl border border-line bg-white px-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.logo} alt={`${p.title} logo`} className="h-9 w-auto max-w-[120px] object-contain" />
                    </span>
                  )}
                  <h2 className="font-semibold transition-colors group-hover:text-accent">
                    {/* Stretched link: makes the whole card clickable without nesting the repo links inside it. */}
                    <a href={p.href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:rounded-2xl">
                      {p.title}
                    </a>
                  </h2>
                </div>
                <ArrowUpRightIcon className="mt-0.5 shrink-0 text-tertiary transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-secondary">{p.description}</p>
              {p.links && p.links.length > 0 && (
                <div className="relative z-10 mt-4 flex flex-wrap gap-2">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs text-secondary transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <GitHubIcon className="size-3.5" />
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-surface px-2.5 py-0.5 text-xs text-secondary">
                    {t}
                  </span>
                ))}
                <span className="ml-auto text-xs text-tertiary">{p.year}</span>
              </div>
            </div>
          </Section>
        ))}
      </ul>
    </>
  );
}
