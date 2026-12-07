import { cn } from "@/lib/utils";

const line = "block h-[2px] rounded-full bg-white/15";

function Estate({ a }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-br from-[#1b1611] via-[#0e0c0a] to-[#0a0908]" />
      <div className="absolute right-0 top-0 h-full w-[44%] bg-gradient-to-br from-[#3b2f1f] to-[#100d0a]" />
      <div
        className="absolute right-[3%] top-[14%] h-[72%] w-[38%] rounded-sm border"
        style={{ borderColor: `${a}66` }}
      />
      <div className="relative flex h-full flex-col justify-center gap-2 p-4">
        <span className="text-[4.5px] uppercase tracking-[0.32em]" style={{ color: a }}>
          Luxury Residences
        </span>
        <span className="font-heading text-[13px] leading-[1.1] text-[#F7F2EA]">
          Aurum
          <br />
          Estates
        </span>
        <span className="h-[1px] w-7" style={{ background: a }} />
        <span className="text-[4.5px] text-[#AAA39A]">3 &amp; 4 BHK · Pune</span>
      </div>
    </>
  );
}

function Menu({ a }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-b from-[#2a1a10] via-[#150f0b] to-[#0a0908]" />
      <div className="relative flex h-full flex-col items-center justify-center gap-1.5 p-4 text-center">
        <span className="text-[4px] uppercase tracking-[0.34em]" style={{ color: a }}>
          Kitchen &amp; Bar
        </span>
        <span className="font-heading text-[13px] leading-tight text-[#F7F2EA]">
          Saffron &amp; Ember
        </span>
        <div className="mt-1 flex gap-1.5">
          <span className="h-6 w-9 rounded-sm bg-gradient-to-br from-[#4a3220] to-[#1a120c]" />
          <span className="h-6 w-9 rounded-sm bg-gradient-to-br from-[#3a2618] to-[#150f0a]" />
          <span className="h-6 w-9 rounded-sm bg-gradient-to-br from-[#523722] to-[#1d130d]" />
        </div>
        <span className="mt-1 text-[4px] uppercase tracking-[0.2em] text-[#AAA39A]">Menu · Events · Reserve</span>
      </div>
    </>
  );
}

function Fitness({ a }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-tr from-[#0c0b09] via-[#151208] to-[#0a0908]" />
      <div className="absolute inset-y-0 right-0 w-[34%] bg-gradient-to-b from-[#2c2408] to-[#0c0b09]" />
      <div className="relative flex h-full flex-col justify-center p-4">
        <span className="text-[4px] uppercase tracking-[0.3em]" style={{ color: a }}>
          Strength · Conditioning
        </span>
        <span className="mt-1 font-heading text-[15px] uppercase leading-none tracking-tight text-[#F7F2EA]">
          Ironclad
          <br />
          Fitness
        </span>
        <div className="mt-2 flex items-end gap-1">
          {[10, 16, 8, 20, 13].map((h, i) => (
            <span key={i} className="w-[3px] rounded-sm" style={{ height: h, background: `${a}${i % 2 ? "66" : "cc"}` }} />
          ))}
        </div>
        <span className="mt-2 inline-flex w-fit rounded-sm px-2 py-[2px] text-[4px] font-semibold uppercase tracking-[0.16em] text-[#090807]" style={{ background: a }}>
          Start trial
        </span>
      </div>
    </>
  );
}

function Interior({ a }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-br from-[#2b2720] via-[#17140f] to-[#0b0a08]" />
      <div
        className="absolute inset-x-[12%] inset-y-[14%] rounded-sm border"
        style={{ borderColor: `${a}55` }}
      />
      <div className="absolute inset-x-[14%] inset-y-[16%] bg-gradient-to-br from-[#4a4032] via-[#241f18] to-[#12100d]" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3">
        <span className="font-heading text-[9px] tracking-[0.2em] text-[#F7F2EA]">MERIDIAN</span>
        <span className="text-[4px] uppercase tracking-[0.24em]" style={{ color: a }}>
          Projects
        </span>
      </div>
    </>
  );
}

function Store({ a }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-b from-[#171410] to-[#0a0908]" />
      <div className="relative flex h-full flex-col p-3">
        <div className="flex items-center justify-between">
          <span className="font-heading text-[8px] tracking-[0.22em] text-[#F7F2EA]">LUMEN</span>
          <span className="text-[4px] uppercase tracking-[0.18em] text-[#AAA39A]">Cart · 2</span>
        </div>
        <div className="mt-2 grid flex-1 grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-1">
              <span className="flex-1 rounded-sm bg-gradient-to-br from-[#33291c] via-[#1c1712] to-[#0f0d0b]" />
              <span className={line} style={{ width: "80%" }} />
              <span className="text-[3.5px]" style={{ color: a }}>
                ₹{["1,240", "890", "2,150"][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function Corporate({ a }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-br from-[#14181c] via-[#0d1013] to-[#090807]" />
      <div className="relative flex h-full flex-col justify-between p-4">
        <span className="font-heading text-[8px] tracking-[0.26em] text-[#F7F2EA]">NORTHBRIDGE</span>
        <div>
          <span className="font-heading text-[12px] leading-tight text-[#F7F2EA]">
            Clarity for
            <br />
            complex decisions.
          </span>
          <div className="mt-2 flex items-end gap-1">
            {[9, 14, 11, 18, 22, 17].map((h, i) => (
              <span key={i} className="w-[4px] rounded-sm" style={{ height: h, background: `${a}${i > 3 ? "dd" : "55"}` }} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

const layouts = { estate: Estate, menu: Menu, fitness: Fitness, interior: Interior, store: Store, corporate: Corporate };

export default function SitePreview({ project, large = false }) {
  const Layout = layouts[project.layout] ?? Estate;
  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0b0a08]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/10" />
        <span className="ml-2 h-2 flex-1 rounded-full bg-white/5" />
      </div>
      <div className={cn("relative overflow-hidden bg-[#0a0908]", large ? "aspect-[16/10]" : "aspect-[4/3]")}>
        <Layout a={project.accent} />
      </div>
    </div>
  );
}