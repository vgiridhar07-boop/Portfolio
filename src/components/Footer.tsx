import { ArrowUp } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-[#0e1118] py-8 text-zinc-400">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="text-sm">
          <p className="font-medium text-zinc-200">{PERSONAL_INFO.name}</p>
          <p className="mt-0.5 text-xs text-zinc-500">
            {PERSONAL_INFO.location}
          </p>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
        </a>
      </div>
    </footer>
  );
}
