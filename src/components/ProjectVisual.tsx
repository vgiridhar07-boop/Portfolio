import type { ProjectVisualKind } from "@/data/portfolio";

interface ProjectVisualProps {
  kind: ProjectVisualKind;
  title: string;
}

export function ProjectVisual({ kind, title }: ProjectVisualProps) {
  switch (kind) {
    case "study-buddy":
      return (
        <div
          aria-label={`${title} architectural preview`}
          className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[#14171f] p-5 text-[#f4f1ea]"
        >
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
            <span>SMARTEDU / 3D STAGE</span>
            <span className="text-[#60a5fa]">GEMINI API</span>
          </div>
          <div className="my-auto grid grid-cols-3 items-center gap-3">
            <div className="col-span-2 space-y-2">
              <p className="font-serif text-xl leading-tight text-white">
                Study Buddy
              </p>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <span
                    key={lvl}
                    className={`h-1.5 flex-1 ${
                      lvl <= 3 ? "bg-[#2563eb]" : "bg-zinc-700"
                    }`}
                  />
                ))}
              </div>
              <p className="font-mono text-[10px] text-zinc-400">
                5-Level Mastery · Classes 1–12
              </p>
            </div>
            <svg
              viewBox="0 0 64 64"
              className="ml-auto h-14 w-14 text-[#60a5fa]"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="12"
                y="16"
                width="40"
                height="32"
                rx="6"
                stroke="currentColor"
                strokeWidth="1.75"
              />
              <circle cx="25" cy="30" r="3" fill="currentColor" />
              <circle cx="39" cy="30" r="3" fill="currentColor" />
              <path
                d="M24 40h16M32 8v8M20 12l4 4M44 12l-4 4"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="flex items-center justify-between border-t border-zinc-800 pt-2.5 font-mono text-[10px] text-zinc-400">
            <span>VOICE TUTOR · PDF VAULT</span>
            <span>THREE.JS</span>
          </div>
        </div>
      );

    case "logistics":
      return (
        <div
          aria-label={`${title} architectural preview`}
          className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[#1d2432] p-5 text-[#f4f1ea]"
        >
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300">
            <span>SWIFTLOAD DISPATCH</span>
            <span className="text-[#60a5fa]">/WS/TRACKING</span>
          </div>
          <div className="my-auto flex items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-serif text-xl leading-tight text-white">
                Logistics Delivery
              </p>
              <p className="font-mono text-[10px] text-zinc-300">
                Customer · Driver · Ledger
              </p>
            </div>
            <svg
              viewBox="0 0 88 52"
              className="h-14 w-24 shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 38 C28 38, 30 14, 50 16 C64 18, 68 32, 78 24"
                stroke="#60a5fa"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <circle cx="10" cy="38" r="4" fill="#f4f1ea" />
              <circle cx="50" cy="16" r="4" fill="#2563eb" />
              <circle cx="78" cy="24" r="4" stroke="#60a5fa" strokeWidth="2" />
            </svg>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-zinc-300">
            <span>SQLITE LEDGER · GEOFENCE</span>
            <span>EXPRESS</span>
          </div>
        </div>
      );

    case "id-card":
      return (
        <div
          aria-label={`${title} architectural preview`}
          className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-[#d8d3c8] bg-[#ebe6dc] p-5 text-[#14171f]"
        >
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#474d59]">
            <span>CR-80 STUDIO</span>
            <span className="text-[#1d4ed8]">PROMPT → SPEC</span>
          </div>
          <div className="my-auto flex items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-serif text-xl leading-tight text-[#14171f]">
                ID Card Studio
              </p>
              <p className="font-mono text-[10px] text-[#474d59]">
                Front &amp; Back Vector Engine
              </p>
            </div>
            <div
              aria-hidden="true"
              className="flex h-16 w-24 shrink-0 flex-col justify-between border border-[#14171f] bg-[#faf8f4] p-2"
            >
              <div className="flex items-center justify-between">
                <span className="h-3 w-3 bg-[#1d4ed8]" />
                <span className="h-1 w-8 bg-[#14171f]/30" />
              </div>
              <div className="space-y-1">
                <span className="block h-1 w-12 bg-[#14171f]" />
                <span className="block h-1 w-9 bg-[#14171f]/40" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#d8d3c8] pt-2.5 font-mono text-[10px] text-[#474d59]">
            <span>QR · BARCODE · PNG/PDF</span>
            <span>SQLITE</span>
          </div>
        </div>
      );

    case "civic-helpline":
      return (
        <div
          aria-label={`${title} architectural preview`}
          className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-[#14171f] p-5 text-[#f4f1ea]"
        >
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
            <span>CIVIC HELPLINE INDIA</span>
            <span className="text-[#60a5fa]">OFFLINE-FIRST</span>
          </div>
          <div className="my-auto flex items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-serif text-xl leading-tight text-white">
                Civic Grievance
              </p>
              <p className="font-mono text-[10px] text-zinc-400">
                36 States/UTs · 170 Districts
              </p>
            </div>
            <svg
              viewBox="0 0 64 56"
              className="h-14 w-16 shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="32"
                cy="28"
                r="20"
                stroke="#3b82f6"
                strokeWidth="1.25"
                strokeDasharray="3 3"
              />
              <circle
                cx="32"
                cy="28"
                r="11"
                stroke="#60a5fa"
                strokeWidth="1.25"
              />
              <circle cx="32" cy="28" r="3.5" fill="#f4f1ea" />
            </svg>
          </div>
          <div className="flex items-center justify-between border-t border-zinc-800 pt-2.5 font-mono text-[10px] text-zinc-400">
            <span>5-STAGE SLA · 50M DEDUP</span>
            <span>INDEXEDDB</span>
          </div>
        </div>
      );

    case "bus-tracking":
      return (
        <div
          aria-label={`${title} architectural preview`}
          className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-[#d8d3c8] bg-[#e6eaf2] p-5 text-[#14171f]"
        >
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#474d59]">
            <span>CAMPUSBUS TELEMETRY</span>
            <span className="text-[#1d4ed8]">MQTT LIVE</span>
          </div>
          <div className="my-auto flex items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-serif text-xl leading-tight text-[#14171f]">
                Bus Tracking
              </p>
              <p className="font-mono text-[10px] text-[#474d59]">
                Driver GPS · Student ETA Map
              </p>
            </div>
            <svg
              viewBox="0 0 76 52"
              className="h-14 w-20 shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="14"
                y="14"
                width="48"
                height="24"
                rx="4"
                stroke="#14171f"
                strokeWidth="1.75"
                fill="#faf8f4"
              />
              <path d="M14 25h48M28 14v11M48 14v11" stroke="#14171f" strokeWidth="1.5" />
              <circle cx="25" cy="39" r="3.5" fill="#1d4ed8" />
              <circle cx="51" cy="39" r="3.5" fill="#1d4ed8" />
            </svg>
          </div>
          <div className="flex items-center justify-between border-t border-[#cbd5e1] pt-2.5 font-mono text-[10px] text-[#474d59]">
            <span>HAVERSINE ETA · LEAFLET</span>
            <span>THREE.JS</span>
          </div>
        </div>
      );
  }
}
