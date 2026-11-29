import { learning } from "@/data/site";
import { ArrowUpRightIcon, CodeIcon } from "./Icons";

export default function LearningCard() {
  return (
    <a
      href={learning.href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col items-center gap-4 rounded-2xl border border-line p-6 text-center transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 sm:flex-row sm:text-left"
    >
      <span className="bg-gradient flex size-12 shrink-0 items-center justify-center rounded-full text-white">
        <CodeIcon width={22} height={22} />
      </span>
      <span className="flex-1">
        <span className="block font-semibold transition-colors group-hover:text-accent">{learning.title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-secondary">{learning.description}</span>
        <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
          <span className="size-1.5 rounded-full bg-accent" />
          {learning.highlight}
        </span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent">
        View profile
        <ArrowUpRightIcon width={14} height={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </a>
  );
}
