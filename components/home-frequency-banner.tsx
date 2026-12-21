import { RadioTower } from "lucide-react"

const frequencies = [
  { frequency: "101.9 FM", details: "Hindi · W270DT" },
  { frequency: "99.9 HD4", details: "Hindi · WCMC-FM" },
  { frequency: "1490 AM", details: "Hindi · WDUR" },
  { frequency: "99.9 FM-HD3", details: "Telugu · WCMC-FM" },
]

export function HomeFrequencyBanner() {
  return (
    <section
      className="border-t border-white/10 bg-[#081225] text-white"
      aria-label="Radio Nyra broadcast frequencies"
    >
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2.5 lg:max-w-[220px]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/30">
              <RadioTower className="h-4 w-4" aria-hidden />
            </span>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-amber-300">
                Raleigh–Durham Dial
              </p>
              <p className="text-xs font-semibold text-white/75">
                24/7 News · Talk · Music
              </p>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {frequencies.map((station) => (
              <div
                key={station.frequency}
                className="flex flex-col justify-center rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-center transition-colors hover:border-white/20 hover:bg-white/[0.07]"
              >
                <span className="text-sm font-black leading-tight tracking-tight text-white sm:text-base">
                  {station.frequency}
                </span>
                <span className="mt-0.5 text-[10px] font-medium text-white/65">
                  {station.details}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
