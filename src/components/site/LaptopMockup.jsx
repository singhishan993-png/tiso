function Bars({ widths, className = "" }) {
  return (
    <div className={className}>
      {widths.map((w, i) => (
        <span key={i} className="mb-1 block h-[2px] rounded-full bg-white/15" style={{ width: w }} />
      ))}
    </div>
  );
}

function Screen() {
  return (
    <div className="aspect-[16/10] w-full bg-[#0a0908] p-3 sm:p-4">
      <div className="flex items-center justify-between">
        <span className="font-heading text-[9px] tracking-[0.34em] text-[#F7F2EA]">AURUM</span>
        <div className="hidden items-center gap-2.5 sm:flex">
          {["Projects", "Residences", "About"].map((t) => (
            <span key={t} className="text-[5px] uppercase tracking-[0.2em] text-[#AAA39A]">
              {t}
            </span>
          ))}
        </div>
        <span className="rounded-full bg-[#D6B889] px-2 py-[3px] text-[5px] font-semibold uppercase tracking-[0.12em] text-[#090807]">
          Book a tour
        </span>
      </div>

      <div className="mt-4 grid grid-cols-[1.15fr_1fr] gap-3 sm:mt-6 sm:gap-4">
        <div>
          <span className="text-[5px] uppercase tracking-[0.3em] text-[#D6B889]">Interior Architecture</span>
          <p className="mt-1.5 font-heading text-[13px] leading-[1.08] text-[#F7F2EA] sm:text-[17px]">
            Spaces that
            <br />
            speak in light.
          </p>
          <Bars widths={["92%", "78%", "64%"]} className="mt-2.5" />
          <span className="mt-3 inline-flex rounded-sm border border-[#D6B889]/45 px-2 py-[3px] text-[5px] uppercase tracking-[0.2em] text-[#D6B889]">
            View portfolio
          </span>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-gradient-to-br from-[#3a2e1e] via-[#191410] to-[#0b0a08]">
          <span className="absolute -right-6 -top-6 h-20 w-20 rounded-full border border-[#D6B889]/30" />
          <span className="absolute -bottom-8 -left-4 h-24 w-24 rounded-full bg-[#D6B889]/10 blur-md" />
          <span className="absolute bottom-2 left-2 h-[1px] w-10 bg-[#D6B889]/70" />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4">
        {["Residences", "Materials", "Enquire"].map((t) => (
          <div key={t} className="rounded-sm border border-white/10 bg-white/[0.03] px-2 py-2">
            <span className="block h-[10px] w-[10px] rounded-sm border border-[#D6B889]/40" />
            <span className="mt-1.5 block text-[5px] uppercase tracking-[0.16em] text-[#AAA39A]">{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PhoneMockup() {
  return (
    <div className="animate-floaty absolute -bottom-8 -left-4 w-[86px] rounded-[16px] border border-white/15 bg-gradient-to-b from-[#2a251e] to-[#100e0c] p-[5px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.95)] sm:-bottom-10 sm:-left-8 sm:w-[112px] sm:rounded-[20px]">
      <div className="overflow-hidden rounded-[12px] bg-[#0a0908] sm:rounded-[16px]">
        <div className="flex items-center justify-between px-2 pt-1.5">
          <span className="h-[3px] w-4 rounded-full bg-white/25" />
          <span className="font-heading text-[5px] tracking-[0.25em] text-[#F7F2EA]">AURUM</span>
          <span className="h-[3px] w-[3px] rounded-full bg-[#D6B889]" />
        </div>
        <div className="px-2 pb-2 pt-3">
          <span className="text-[4px] uppercase tracking-[0.3em] text-[#D6B889]">New release</span>
          <p className="mt-1 font-heading text-[8px] leading-tight text-[#F7F2EA]">
            Quiet luxury,
            <br />
            built to last.
          </p>
          <div className="mt-2 aspect-[3/4] rounded-sm bg-gradient-to-br from-[#3d301f] via-[#1a1511] to-[#0c0a09]">
            <span className="mt-1 ml-1 block h-[1px] w-5 bg-[#D6B889]/70" />
          </div>
          <span className="mt-2 block rounded-full bg-[#D6B889] py-[3px] text-center text-[4px] font-semibold uppercase tracking-[0.14em] text-[#090807]">
            Enquire now
          </span>
        </div>
      </div>
    </div>
  );
}

export default function LaptopMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[620px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-12 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,184,137,0.22),transparent_62%)] blur-2xl"
      />
      <div className="relative">
        <div className="rounded-[16px] border border-white/10 bg-gradient-to-b from-[#2b261f] to-[#12100e] p-2 shadow-[0_50px_90px_-30px_rgba(0,0,0,0.95)] sm:rounded-[20px] sm:p-2.5">
          <div className="overflow-hidden rounded-[9px] border border-black/70 bg-[#0a0908]">
            <Screen />
          </div>
        </div>
        <div aria-hidden className="mx-auto h-2.5 w-[104%] -translate-x-[2%] rounded-b-[10px] bg-gradient-to-b from-[#332c23] via-[#1b1712] to-[#0c0a08] sm:h-3.5" />
        <div aria-hidden className="mx-auto h-1 w-16 rounded-b-full bg-black/60" />
      </div>
      <PhoneMockup />
      <div className="absolute -right-2 top-6 hidden rounded-sm border border-primary/25 bg-[#100e0c]/90 px-3 py-2 backdrop-blur sm:block">
        <p className="text-[0.55rem] uppercase tracking-[0.2em] text-muted-foreground">Performance</p>
        <p className="font-heading text-lg text-primary">98 / 100</p>
      </div>
    </div>
  );
}