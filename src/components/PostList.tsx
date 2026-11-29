import Link from "next/link";
import type { Post } from "@/data/site";
import { LinkedInIcon } from "@/components/Icons";

export function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

const rowClass =
  "group flex flex-col items-center gap-1 rounded-xl px-3 py-3 text-center transition-colors hover:bg-surface sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:text-left";

export default function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return <p className="text-secondary">No posts yet. Check back soon.</p>;
  }

  return (
    <ul className="-mx-3 flex flex-col">
      {posts.map((post) => {
        const content = (
          <>
            <span className="inline-flex items-center gap-2 font-medium transition-colors group-hover:text-accent">
              {post.title}
              {post.linkedin && (
                <LinkedInIcon width={14} height={14} className="shrink-0 text-tertiary group-hover:text-accent" />
              )}
            </span>
            <time dateTime={post.date} className="shrink-0 text-sm text-tertiary">
              {formatDate(post.date)}
            </time>
          </>
        );

        return (
          <li key={post.slug}>
            {post.linkedin ? (
              <a href={post.linkedin} target="_blank" rel="noreferrer" aria-label={`${post.title} (on LinkedIn)`} className={rowClass}>
                {content}
              </a>
            ) : (
              <Link href={`/posts/${post.slug}`} className={rowClass}>
                {content}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
