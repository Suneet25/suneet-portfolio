import type { Metadata } from "next";
import { linkedinActivity, posts } from "@/data/site";
import { ArrowUpRightIcon, LinkedInIcon } from "@/components/Icons";
import PageHeader from "@/components/PageHeader";
import PostList from "@/components/PostList";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "Posts", description: "Thoughts on software, design, and more." };

export default function PostsPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHeader title="Posts" subtitle="Thoughts on software, design, and what I'm learning." />
      <Section index={1}>
        {sorted.length > 0 ? (
          <>
            <PostList posts={sorted} />
            <a
              href={linkedinActivity}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-accent"
            >
              <LinkedInIcon width={16} height={16} />
              More on LinkedIn
              <ArrowUpRightIcon width={14} height={14} />
            </a>
          </>
        ) : (
          <a
            href={linkedinActivity}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col items-center gap-4 rounded-2xl border border-line p-6 text-center transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 sm:flex-row sm:text-left"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
              <LinkedInIcon width={22} height={22} />
            </span>
            <span className="flex-1">
              <span className="block font-semibold transition-colors group-hover:text-accent">I post on LinkedIn</span>
              <span className="mt-1 block text-sm leading-relaxed text-secondary">
                That&apos;s where I share what I&apos;m building and learning. Follow along there.
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent">
              Read my posts
              <ArrowUpRightIcon width={14} height={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        )}
      </Section>
    </>
  );
}
