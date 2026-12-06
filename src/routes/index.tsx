import { createFileRoute } from "@tanstack/react-router";
import video from "../assets/car_run.mp4.asset.json";
import poster from "../assets/car_poster.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ibrahim Ahmed — UCLA IEEE Donkey Racers" },
      { name: "description", content: "Power distribution, motor control and embedded bring-up for an autonomous RC car." },
      { property: "og:title", content: "Ibrahim Ahmed — UCLA IEEE Donkey Racers" },
      { property: "og:description", content: "Power distribution, motor control and embedded bring-up for an autonomous RC car." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const chain = [
  { name: "7.4V 2S LiPo", spec: "320 mAh · up to 8.4V full", kind: "power" },
  { name: "Buck converter", spec: "steps 7.4–8.4V → regulated 5V", kind: "power" },
  { name: "Raspberry Pi", spec: "runs drive + vision code", kind: "logic" },
  { name: "PCA9685", spec: "I²C in → 16× 12‑bit PWM out", kind: "logic" },
  { name: "ESC → DC motor", spec: "throttle, battery-side power", kind: "drive" },
  { name: "Servo", spec: "steering, 1–2 ms pulse", kind: "drive" },
];

const lessons = [
  { t: "Common ground", d: "Every board ties to one ground reference. Without it, a “5V” signal from one device can be meaningless or damaging to another." },
  { t: "Never back-feed the Pi", d: "The battery is above 5V. Putting it directly on the 5V rail overvolts and kills the Pi, so a buck converter sits between them." },
  { t: "Keep motor current off the logic rail", d: "The ESC draws its power from the battery, never from the Pi's 5V pin, so motor current spikes can't reach the Pi." },
  { t: "Bridge protocols in hardware", d: "The Pi speaks I²C; motors need PWM. A PCA9685 does the translation and keeps PWM timing off the Pi's CPU." },
];

const relevance = [
  ["Power systems", "Battery → regulator → logic/drive split, with each load sized and isolated."],
  ["Bring-up & debug", "Board-by-board power-up, checking rails and PWM before connecting motors."],
  ["Wiring & harnessing", "Hand-wired the full car: power, I²C bus, PWM channels, and ESC/servo leads."],
  ["Robotics / automation", "Closed the loop from software command to physical actuation on a moving platform."],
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
              An autonomous RC race car built around a Raspberry Pi. I worked on the electrical side: how power gets from a LiPo to
              the logic and the motors safely, and how software commands become PWM at the wheels.
            </p>
            <div className="mt-8 flex flex-wrap gap-2 font-mono text-xs">
              {["Power distribution", "Buck regulation", "I²C", "PWM", "Wiring", "Bring-up", "Python"].map((t) => (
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
        <pre className="mt-6 overflow-x-auto rounded-md border border-border bg-card p-5 font-mono text-xs leading-6 text-muted-foreground">
{`LiPo 7.4V ──┬──► Buck ──5V──► Raspberry Pi ──I²C (SDA/SCL)──► PCA9685
            │                                                │ PWM ch.
            └──────────────► ESC ◄───────────────────────────┤
                              │                              └──► Servo (steer)
                              └──► DC motor (throttle)
GND: common to every board`}
        </pre>
      </section>

      <section className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Heading n="02" title="Design decisions" sub="The rules the build is based on, and why." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {lessons.map((l) => (
              <div key={l.t} className="border-l-2 border-primary pl-5">
                <h3 className="text-lg font-semibold">{l.t}</h3>
                <p className="mt-2 text-muted-foreground">{l.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Heading n="03" title="Motor control with PWM" sub="Same pin, two meanings." />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Wave label="DC motor via ESC" desc="Duty cycle sets average power. Higher duty means a higher average voltage and more speed." duty={0.75} />
          <Wave label="Steering servo" desc="Pulse width sets the angle. The period stays fixed and the pulse shifts between about 1 and 2 ms." duty={0.12} />
        </div>
        <pre className="mt-6 overflow-x-auto rounded-md border border-border bg-card p-5 font-mono text-sm">
<span className="text-muted-foreground"># 16-bit duty value written over I²C to the PCA9685{"\n"}</span>
pca.frequency = <span className="text-primary">60</span>{"\n"}
pca.channels[ESC_CHANNEL].duty_cycle = <span className="text-primary">7700</span>   <span className="text-muted-foreground"># ≈ neutral throttle</span>
        </pre>
      </section>

      <section className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Heading n="04" title="Teaching it back" sub="I co-led “Lecture 2: Let's Build A Car!” for new members." />
          <p className="mt-6 max-w-3xl text-muted-foreground">
            Covered power architecture, common ground, why the buck converter matters, I²C (start/stop, ACK/NACK, reads, clock
            stretching), and PWM for both motor types, plus lab safety for LiPo batteries and the Pi.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Heading n="05" title="Why it maps to this role" sub="PCB & power systems engineer at Aurelius." />
        <div className="mt-10 divide-y divide-border border-y border-border">
          {relevance.map(([k, v]) => (
            <div key={k} className="grid gap-2 py-5 md:grid-cols-[220px_1fr]">
              <span className="font-mono text-sm text-primary">{k}</span>
              <span>{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-10 font-mono text-xs text-muted-foreground">Next step: replace the hand-wired harness with a custom carrier PCB that holds the buck, PCA9685 and ESC headers on one board.</p>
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

function Wave({ label, desc, duty }: { label: string; desc: string; duty: number }) {
  const w = 400, h = 80, cycles = 4, p = w / cycles;
  let d = `M0 ${h - 10}`;
  for (let i = 0; i < cycles; i++) {
    const x = i * p;
    d += ` L${x} 10 L${x + p * duty} 10 L${x + p * duty} ${h - 10} L${x + p} ${h - 10}`;
  }
  return (
    <div className="rounded-md border border-border bg-card p-5">
      <div className="flex items-baseline justify-between">
        <h3 className="text-lg font-semibold">{label}</h3>
        <span className="font-mono text-xs text-signal">{Math.round(duty * 100)}% duty</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 w-full" aria-hidden>
        <path d={d} fill="none" stroke="var(--signal)" strokeWidth="2" />
      </svg>
      <p className="mt-3 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}
