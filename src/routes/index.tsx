import { createFileRoute } from "@tanstack/react-router";
import video from "../assets/car_run.mp4.asset.json";
import poster from "../assets/car_poster.jpg.asset.json";
import { SystemSchematic } from "@/components/system-schematic";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ibrahim Ahmed — UCLA IEEE Donkey Racers" },
      { name: "description", content: "Ibrahim Ahmed's Raspberry Pi camera capture, computer-vision object detection, and assembly work for UCLA IEEE Donkey Racers." },
      { property: "og:title", content: "Ibrahim Ahmed — UCLA IEEE Donkey Racers" },
      { property: "og:description", content: "Ibrahim Ahmed's Raspberry Pi camera capture, computer-vision object detection, and assembly work for UCLA IEEE Donkey Racers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const chain = [
  { name: "7.4V 2S LiPo", spec: "320 mAh · up to 8.4V full", kind: "power" },
  { name: "Buck converter", spec: "steps 7.4–8.4V → regulated 5V", kind: "power" },
  { name: "Raspberry Pi", spec: "camera capture + object detection", kind: "logic" },
  { name: "PCA9685", spec: "I²C in → 16× 12‑bit PWM out", kind: "logic" },
  { name: "ESC → DC motor", spec: "throttle, battery-side power", kind: "drive" },
  { name: "Servo", spec: "steering, 1–2 ms pulse", kind: "drive" },
];

const lessons = [
  { t: "Common ground", d: "Every board ties to one ground reference. Without it, a “5V” signal from one device can be meaningless or damaging to another." },
  { t: "Never back-feed the Pi", d: "The battery is above 5V. Putting it directly on the 5V rail overvolts and kills the Pi, so a buck converter sits between them." },
  { t: "Keep motor current off the logic rail", d: "The ESC draws its power from the battery, not the Pi's 5V pin. Separating the supply paths reduces stress on the logic rail; grounding and noise management still matter." },
  { t: "Bridge protocols in hardware", d: "The Pi speaks I²C; motors need PWM. A PCA9685 does the translation and keeps PWM timing off the Pi's CPU." },
];

const relevance = [
  ["Embedded perception", "Wrote Raspberry Pi code for camera capture and computer-vision object detection on a physical robotics platform."],
  ["Hardware integration", "Helped assemble the car, working at the boundary between embedded software and physical hardware."],
  ["System understanding", "Understand the battery-to-regulator power path and the separation between logic and motor power."],
  ["Team collaboration", "Contributed the Raspberry Pi software while my partner led the PWM motor-control work."],
];

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans">
      <section className="relative overflow-hidden border-b border-border">
        <div className="grid-bg absolute inset-0 opacity-30" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.3fr_1fr] md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Project portfolio · for Aurelius</p>
            <h1 className="mt-4 text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              UCLA IEEE<br />Donkey Racers
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              An autonomous RC race car built around a Raspberry Pi. I wrote embedded code for camera capture and
              computer-vision object detection, and helped assemble the car—bringing perception software onto a real robotics platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-2 font-mono text-xs">
              {["Embedded software", "Computer vision", "Object detection", "Raspberry Pi", "Car assembly"].map((t) => (
                <span key={t} className="rounded-sm border border-border bg-card px-3 py-1.5">{t}</span>
              ))}
            </div>
            <p className="mt-8 font-mono text-sm text-muted-foreground">Ibrahim Ahmed</p>
          </div>
          <figure className="mx-auto w-full max-w-xs">
            <div className="overflow-hidden rounded-md border border-border bg-card shadow-2xl">
              <video src={video.url} poster={poster.url} controls muted loop playsInline autoPlay className="aspect-[9/16] w-full object-cover" />
            </div>
            <figcaption className="mt-3 font-mono text-xs text-muted-foreground">
              <span className="text-signal">●</span> Live: the car's onboard camera streaming to the control dashboard
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Heading n="01" title="System architecture" sub="Power flows down; commands flow across." />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {chain.map((c, i) => (
            <div key={c.name} className="rounded-md border border-border bg-card p-5">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span className={c.kind === "power" ? "text-primary" : c.kind === "logic" ? "text-signal" : "text-chart-3"}>{c.kind}</span>
              </div>
              <h3 className="mt-3 text-xl font-semibold">{c.name}</h3>
              <p className="mt-1 font-mono text-sm text-muted-foreground">{c.spec}</p>
            </div>
          ))}
        </div>
        <SystemSchematic />
      </section>

      <section className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Heading n="02" title="My contribution" sub="Camera capture, object detection, and hands-on assembly." />
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div className="border-l-2 border-signal pl-5">
              <p className="font-mono text-xs uppercase text-signal">Primary responsibility</p>
              <h3 className="mt-3 text-xl font-semibold">Embedded computer vision</h3>
              <p className="mt-3 text-muted-foreground">I wrote the Raspberry Pi code for capturing camera images and using computer vision to detect objects. My primary contribution was the car’s perception software: taking visual input and identifying objects in the scene.</p>
              <div className="mt-5 flex flex-wrap items-center gap-3 font-mono text-xs text-signal" aria-label="Perception pipeline">
                <span>Camera capture</span><span aria-hidden>→</span><span>Computer vision</span><span aria-hidden>→</span><span>Object detection</span>
              </div>
            </div>
            <div className="border-l-2 border-primary pl-5">
              <p className="font-mono text-xs uppercase text-primary">Supporting contribution</p>
              <h3 className="mt-3 text-xl font-semibold">Hands-on car assembly</h3>
              <p className="mt-3 text-muted-foreground">I also helped put the car together, gaining practical experience with the physical platform the software runs on.</p>
            </div>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">Motor control with PWM was primarily my partner’s responsibility; my focus was the Raspberry Pi code and supporting assembly work.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
          <Heading n="03" title="Understanding the hardware" sub="The power and signal architecture behind the software." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {lessons.map((l) => (
              <div key={l.t} className="border-l-2 border-primary pl-5">
                <h3 className="text-lg font-semibold">{l.t}</h3>
                <p className="mt-2 text-muted-foreground">{l.d}</p>
              </div>
            ))}
          </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Heading n="04" title="Why it maps to this role" sub="Relevant foundations for Aurelius’s PCB & power systems role." />
        <div className="mt-10 divide-y divide-border border-y border-border">
          {relevance.map(([k, v]) => (
            <div key={k} className="grid gap-2 py-5 md:grid-cols-[220px_1fr]">
              <span className="font-mono text-sm text-primary">{k}</span>
              <span>{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-muted-foreground">My strongest foundation is embedded perception and hands-on integration. At Aurelius, I want to build on that experience toward deeper board-level and power-systems engineering.</p>
      </section>
    </main>
  );
}

function Heading({ n, title, sub }: { n: string; title: string; sub: string }) {
  return (
    <div>
      <p className="font-mono text-xs text-primary">{n}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      <p className="mt-2 text-muted-foreground">{sub}</p>
    </div>
  );
}

