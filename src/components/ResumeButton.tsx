"use client";

import { site } from "@/data/site";
import { DownloadIcon } from "./Icons";

const fileName = site.resume.split("/").pop();

// Opens the resume in a new tab to read and downloads a copy at the same time.
// The link itself opens the PDF (also the fallback without JS); the click adds the download.
export default function ResumeButton({ className = "" }: { className?: string }) {
  const download = () => {
    const a = document.createElement("a");
    a.href = site.resume;
    a.download = fileName ?? "resume.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <a
      href={site.resume}
      target="_blank"
      rel="noreferrer"
      onClick={download}
      className={`bg-gradient inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium text-white shadow-lg shadow-accent/20 transition hover:opacity-90 ${className}`}
    >
      <DownloadIcon width={16} height={16} />
      Download Resume
    </a>
  );
}
