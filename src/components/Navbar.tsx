"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Github, Linkedin, Menu, X } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data/portfolio";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#d8d3c8] bg-[#f4f1ea]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Left: Editorial starburst emblem + identity */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#14171f] transition-colors hover:text-[#1d4ed8]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 shrink-0 text-[#1d4ed8]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
          </svg>
          <span className="truncate">{PERSONAL_INFO.roleShort}</span>
        </a>

        {/* Center: Primary navigation with active indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "text-[#1d4ed8]"
                    : "text-[#474d59] hover:text-[#14171f]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#1d4ed8] transition-transform duration-200 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: GitHub & LinkedIn shortcuts + editorial arrow link */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 sm:flex">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d8d3c8] bg-[#faf8f4] text-[#14171f] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
            >
              <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d8d3c8] bg-[#faf8f4] text-[#14171f] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
            >
              <Linkedin className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          </div>

          <a
            href="#contact"
            className="hidden items-center gap-2 border-l border-[#d8d3c8] pl-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14171f] transition-colors hover:text-[#1d4ed8] md:inline-flex"
          >
            <span>Collaborate</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#1d4ed8]" strokeWidth={1.75} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-9 w-9 items-center justify-center border border-[#d8d3c8] bg-[#faf8f4] text-[#14171f] transition-colors hover:border-[#14171f] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#d8d3c8] bg-[#faf8f4] px-4 py-4 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block border px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? "border-[#1d4ed8] bg-[#1d4ed8] text-white"
                        : "border-[#d8d3c8] bg-[#f4f1ea] text-[#14171f] hover:border-[#14171f]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 flex items-center gap-3 border-t border-[#d8d3c8] pt-3 sm:hidden">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 border border-[#d8d3c8] bg-[#f4f1ea] px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#14171f]"
            >
              <Github className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 border border-[#d8d3c8] bg-[#f4f1ea] px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#14171f]"
            >
              <Linkedin className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>LinkedIn</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
