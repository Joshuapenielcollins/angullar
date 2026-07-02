import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Asterisk,
  Check,
} from "lucide-react";
import heroVan from "@/assets/hero-van.jpg";
import heroVanSunset from "@/assets/hero-van-sunset.png.asset.json";
import vanHeroAsset from "@/assets/van-hero.png.asset.json";
import vanBlueAsset from "@/assets/van-blue.png.asset.json";
import logo9Asset from "@/assets/logo-9.png.asset.json";
import docVanLeft from "@/assets/doc-van-left.jpg";
import docVanRight from "@/assets/doc-van-right.jpg";
import docVanFront from "@/assets/doc-van-front.jpg";
import docVanRear from "@/assets/doc-van-rear.jpg";
import docPublic1 from "@/assets/doc-public-1.jpg";
import docPublic2 from "@/assets/doc-public-2.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Moving Landmark - LED Wall Roadshow · Q3–Q4 2026 · Angullar Media" },
      { name: "description", content: "Tirupur's largest mobile LED advertising event. 6 months, 158 days on road, 20 km daily, 30 advertiser placements only. From ₹550/day." },
      { property: "og:title", content: "A Moving Landmark - Q3–Q4 2026 LED Roadshow" },
      { property: "og:description", content: "Half a year on the road across Tirupur's busiest streets and arteries. 30 placements only." },
      { property: "og:image", content: heroVan },
      { name: "twitter:image", content: heroVan },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Nav />
      <DriveIntro />
      <Cover />
      <FactStrip />
      <Editorial />
      <Numbers />
      <Batches />
      <Coverage />
      <Vehicle />
      <Maths />
      <Roadmap />
      <Terms />
      <Closing />
      <Colophon />
    </main>
  );
}

/* ─────────── shared ─────────── */

function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] opacity-[0.06] mix-blend-multiply"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    />
  );
}

function Nav() {
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-foreground/10 bg-background/70 px-5 py-2.5 backdrop-blur-xl">
        <a href="#" className="flex items-center gap-2">
          <img src={logo9Asset.url} alt="Angullar Media" className="h-8 w-auto" />
        </a>
        <nav className="hidden items-center gap-7 text-[13px] text-foreground/75 md:flex">
          <a href="#campaign" className="hover:text-foreground">Campaign</a>
          <a href="#batches" className="hover:text-foreground">Batches</a>
          <a href="#coverage" className="hover:text-foreground">Coverage</a>
          <a href="#vehicle" className="hover:text-foreground">Vehicle</a>
          <a href="#math" className="hover:text-foreground">Pricing</a>
        </nav>
        <a
          href="#book"
          className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--apple-blue)] px-3.5 py-1.5 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
        >
          Book a slot
        </a>
      </div>
    </header>
  );
}

function Eyebrow({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-3 text-mono text-[10px] tracking-[0.18em] text-foreground">
      <span className="grid size-5 place-items-center rounded-full border border-foreground/40">{n}</span>
      <span className="h-px w-10 bg-foreground/40" />
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}

function Counter({ to, suffix = "", duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const mv = useMotionValue(0);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(mv, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.floor(v)),
    });
    return () => c.stop();
  }, [inView, to, duration, mv]);
  return (
    <span ref={ref} className="tabular-nums">
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/* ─────────── scroll-driven drive intro ─────────── */

function DriveIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // van drives left -> right across viewport
  const x = useTransform(scrollYProgress, [0, 0.85], ["-55vw", "70vw"]);
  // road lines pan
  const roadX = useTransform(scrollYProgress, [0, 1], ["0%", "-200%"]);
  // headline fades in toward the end
  const headlineOpacity = useTransform(scrollYProgress, [0.55, 0.85], [0, 1]);
  const headlineY = useTransform(scrollYProgress, [0.55, 0.9], [40, 0]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section ref={ref} className="relative h-[110vh] w-full md:h-[140vh] lg:h-[160vh]">
      <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden bg-background text-foreground">
        {/* soft brand wash */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 0%, color-mix(in oklab, var(--color-apple-blue) 12%, transparent), transparent 60%)",
          }}
        />

        {/* headline that reveals on scroll */}
        <motion.div
          style={{ opacity: headlineOpacity, y: headlineY }}
          className="pointer-events-none absolute inset-x-0 top-[10vh] z-20 mx-auto max-w-6xl px-4 text-center md:top-[14vh] md:px-6"
        >
          <p className="text-mono text-[10px] tracking-[0.3em] text-[color:var(--apple-blue)] md:text-[11px]">
            Q3 - Q4 / 2026 - TIRUPUR
          </p>
          <h1 className="mt-3 text-display text-[clamp(1.8rem,7vw,6.5rem)] text-foreground md:mt-4">
            LED Wall Roadshow Van
            <br />
            <span className="text-[color:var(--apple-blue)]">Assorted Ad.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground md:mt-5 md:text-base md:text-lg">
            One van. Thirty brands on rotation. Every street in Tirupur, every single day.
          </p>
        </motion.div>

        {/* road */}
        <div className="absolute bottom-[16vh] left-0 right-0 h-[4px] bg-foreground/15 md:bottom-[18vh] md:h-[6px]" />
        <motion.div
          aria-hidden
          className="absolute bottom-[16vh] left-0 right-0 h-[4px] md:bottom-[18vh] md:h-[6px]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, color-mix(in oklab, var(--color-apple-blue) 90%, transparent) 0 32px, transparent 32px 64px)",
            backgroundPositionX: roadX,
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-[16vh] bg-gradient-to-b from-transparent to-foreground/5 md:h-[18vh]" />

        {/* traditional ad obstacles the van knocks down as it passes */}
        <Obstacle progress={scrollYProgress} hit={0.18} label="STATIC BILLBOARD" sub="Rs per month - one spot" />
        <Obstacle progress={scrollYProgress} hit={0.32} label="NEWSPAPER AD" sub="seen once - thrown away" />
        <Obstacle progress={scrollYProgress} hit={0.46} label="WALL POSTER" sub="torn by tomorrow" />
        <Obstacle progress={scrollYProgress} hit={0.6} label="STATIC HOARDING" sub="one junction - no movement" />
        <Obstacle progress={scrollYProgress} hit={0.74} label="PAMPHLET DROP" sub="binned in seconds" />

        {/* van */}
        <motion.div
          style={{ x }}
          className="absolute bottom-[14vh] left-0 z-10 w-[72vw] max-w-[820px] origin-bottom translate-y-[18%] sm:w-[65vw] md:bottom-[16vh] md:w-[60vw]"
        >
          <div className="relative">
            <img
              src={vanBlueAsset.url}
              alt="Blue LED roadshow van with brand-ready LED wall"
              className="block w-full select-none drop-shadow-2xl"
              draggable={false}
            />
          </div>
        </motion.div>

        {/* scroll hint */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 text-mono text-[10px] tracking-[0.3em] text-muted-foreground md:bottom-6"
        >
          SCROLL - DRIVE THE VAN - 
        </motion.div>
      </div>
    </section>
  );
}

function Obstacle({
  progress,
  hit,
  label,
  sub,
}: {
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  hit: number;
  label: string;
  sub: string;
}) {
  // before hit: standing tall. at hit: smashed away to the left + spin + fade.
  const opacity = useTransform(progress, [hit - 0.04, hit, hit + 0.06], [1, 1, 0]);
  const tx = useTransform(progress, [hit, hit + 0.12], [0, -140]);
  const ty = useTransform(progress, [hit, hit + 0.12], [0, 100]);
  const rot = useTransform(progress, [hit, hit + 0.12], [0, -55]);
  const scale = useTransform(progress, [hit, hit + 0.12], [1, 0.6]);
  // horizontal placement matches van x range (-55vw .. 70vw) at this hit
  const leftVw = -55 + ((hit / 0.85) * 125) + 26;
  return (
    <motion.div
      aria-hidden
      style={{
        left: `${leftVw}vw`,
        opacity,
        x: tx,
        y: ty,
        rotate: rot,
        scale,
      }}
      className="pointer-events-none absolute bottom-[17vh] z-[5] -translate-x-1/2 origin-bottom md:bottom-[19vh]"
    >
      {/* post */}
      <div className="mx-auto h-[5vh] w-[2px] bg-foreground/40 md:h-[8vh] md:w-[3px]" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full">
        <div className="rounded-md border border-foreground/20 bg-foreground/5 px-2 py-1 text-center backdrop-blur-sm md:px-3 md:py-2">
          <div className="text-mono text-[8px] tracking-[0.2em] text-foreground/70 md:text-[9px]">{label}</div>
          <div className="mt-0.5 text-[8px] text-muted-foreground md:text-[9px]">{sub}</div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────── cover (post-intro context block) ─────────── */

function Cover() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section ref={ref} className="relative w-full overflow-hidden pt-16 lg:pt-20">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm font-medium text-[color:var(--apple-blue)]"
        >
          A Moving Landmark · 158 days on road
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-3 text-display text-[clamp(2.8rem,8vw,7rem)]"
        >
          LED wall road show assorted ad - Q3 - Q4 2026
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mx-auto mt-5 max-w-2xl text-[clamp(1.1rem,1.6vw,1.45rem)] font-medium leading-snug text-foreground/80"
        >
          The same van drives the same full <strong className="font-semibold text-foreground">20 km route every single day</strong> - covering all of Tirupur. It does not park, it does not pick one neighbourhood a month. Every day, every area.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-7 flex items-center justify-center gap-6 text-[15px]"
        >
          <a href="#book" className="inline-flex items-center gap-1 font-medium text-[color:var(--apple-blue)] hover:underline">
            Book a slot <ArrowRight className="size-3.5" />
          </a>
          <a href="#campaign" className="inline-flex items-center gap-1 font-medium text-[color:var(--apple-blue)] hover:underline">
            Learn more <ArrowDown className="size-3.5" />
          </a>
        </motion.div>
        <div className="mt-3 text-sm text-muted-foreground">
          From <span className="font-semibold text-foreground">₹550</span>/day · 158 days · 30 slots only
        </div>
      </div>

      <motion.div
        style={{ y }}
        className="relative mx-auto mt-10 max-w-6xl px-5"
      >
        <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-secondary shadow-2xl shadow-foreground/10">
          <img src={heroVanSunset.url} alt="Angullar Media LED Wall Roadshow Van on Avinashi Road at sunset" className="h-full w-full object-cover" />
          <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-background/85 px-3 py-1.5 text-[11px] font-medium backdrop-blur">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--apple-blue)] opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-[color:var(--apple-blue)]" />
            </span>
            On route · Avinashi Road
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between border-b border-foreground/15 pb-1">
      <span className="text-muted-foreground">{k}</span>
      <span className="text-foreground">{v}</span>
    </div>
  );
}

/* ─────────── ticker ─────────── */

function FactStrip() {
  const items = [
    "Q3–Q4 / 2026",
    "★ 158 CAMPAIGN DAYS",
    "20 KM DAILY · TIRUPUR",
    "16 ROUTES · TIRUPUR ALL AREAS",
    "P4 · 5500 NITS · IP65",
    "30 PLACEMENTS · 10 PER BATCH",
    "FROM ₹550 / DAY",
    "★ NEW IN TIRUPUR · FIRST OF ITS KIND",
  ];
  const row = [...items, ...items];
  return (
    <div className="relative mt-16 overflow-hidden border-y border-foreground/10 bg-foreground py-3 text-background">
      <div className="flex w-max gap-10 whitespace-nowrap text-[12px] font-medium tracking-tight" style={{ animation: "ticker 38s linear infinite" }}>
        {row.map((x, i) => (
          <span key={i} className="flex items-center gap-10">
            <span>{x}</span>
            <span className="text-[color:var(--apple-blue)] brightness-150">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────── editorial intro ─────────── */

function Editorial() {
  return (
    <section id="campaign" className="mx-auto max-w-5xl px-5 py-20 text-center lg:py-28">
      <p className="text-sm font-medium text-[color:var(--apple-blue)]">The pitch</p>
      <h2 className="mt-3 text-display text-[clamp(2.2rem,5.5vw,4.8rem)]">
        Tirupur doesn't need another hoarding.
        <br />
        <span className="text-italic-display">It needs a spectacle.</span>
      </h2>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        For six months, one P4 LED truck moves through every artery of the city - Avinashi Road, Kangeyam Road, Dharapuram Road, PN Road - surfacing at the festivals, mills, and junctions where Tirupur actually looks up.
      </p>
    </section>
  );
}

/* ─────────── numbers ─────────── */

const STATS: { n: number; suffix: string; label: string; sub: string }[] = [
  { n: 20, suffix: " km", label: "Every day", sub: "Same full route, every working day" },
  { n: 16, suffix: "", label: "Areas covered", sub: "All in one day - not one per month" },
  { n: 158, suffix: "", label: "Days on road", sub: "Mon–Fri across 6 months" },
  { n: 30, suffix: "", label: "Ad slots, total", sub: "10 per batch · then closed" },
  { n: 5500, suffix: " nits", label: "LED brightness", sub: "Readable in full daylight" },
  { n: 1920, suffix: " Hz", label: "Refresh rate", sub: "Flicker-free on camera" },
];

function Numbers() {
  return (
    <section className="border-y border-foreground/20 bg-secondary/40">
      <div className="mx-auto max-w-[1480px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Eyebrow n="-" label="BY THE NUMBERS" />
          <span className="text-mono text-[10px] text-muted-foreground">SOURCE / ANGULLAR MEDIA, 2026</span>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-foreground/20 bg-foreground/20 md:grid-cols-3">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group relative bg-background p-6 lg:p-8"
            >
              <div className="text-mono text-[10px] text-muted-foreground">/{String(i + 1).padStart(2, "0")}</div>
              <div className="mt-3 font-display text-[clamp(2.6rem,5.5vw,4.4rem)] leading-none">
                <Counter to={s.n} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-base font-medium">{s.label}</div>
              <div className="text-sm text-muted-foreground">{s.sub}</div>
              <span className="absolute right-4 top-4 text-acid opacity-0 transition-opacity group-hover:opacity-100">
                <Asterisk className="size-4" />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── batches ─────────── */

const BATCHES = [
  { id: "MORN", name: "Morning", time: "6 AM - 11 AM", icon: "☀", note: "Office-goers, mills, school-zones" },
  { id: "AFTN", name: "Afternoon", time: "11 AM - 4 PM", icon: "◐", note: "Market crowds, lunch hours" },
  { id: "EVEN", name: "Evening", time: "4 PM - 9 PM", icon: "☾", note: "Peak footfall, retail, festivals" },
];

function Batches() {
  return (
    <section id="batches" className="mx-auto max-w-[1480px] px-5 py-20 lg:px-8 lg:py-24">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-5">
          <Eyebrow n="02" label="THREE BATCHES · TEN SLOTS EACH" />
          <h2 className="mt-6 text-display text-[clamp(2.4rem,5.5vw,4.8rem)]">
            Three windows.
            <br />
            <em className="text-italic-display">Thirty</em> placements.
            <br />
            Then it's closed.
          </h2>
          <p className="mt-6 max-w-md text-base text-muted-foreground">
            The van runs three batches per day - 5 hours each, 20 km each. Inside every batch, your 30-second ad enters a rotation of ten - guaranteeing roughly 10 plays per hour, every operating day.
          </p>
        </div>

        <div className="col-span-12 grid grid-cols-1 gap-5 lg:col-span-7 lg:grid-cols-1">
          {BATCHES.map((b, i) => (
            <motion.article
              key={b.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative grid grid-cols-12 items-center gap-4 rounded-sm border border-foreground/25 bg-background p-5 transition-shadow hover:ink-shadow lg:p-7"
            >
              <div className="col-span-12 flex items-center justify-between md:col-span-4">
                <div>
                  <div className="text-mono text-[10px] text-muted-foreground">/{b.id}</div>
                  <div className="font-display text-3xl lg:text-4xl">{b.name}</div>
                  <div className="text-mono text-[10px] text-muted-foreground">{b.time}</div>
                </div>
                <div className="text-4xl text-acid md:hidden">{b.icon}</div>
              </div>
              <div className="col-span-12 md:col-span-5">
                <div className="text-mono text-[10px] text-muted-foreground">SLOT GRID · 10 / 10</div>
                <div className="mt-2 grid grid-cols-10 gap-1">
                  {Array.from({ length: 10 }).map((_, k) => (
                    <span
                      key={k}
                      className="grid aspect-square place-items-center border border-foreground/30 text-mono text-[9px] text-foreground/70 transition-colors group-hover:bg-acid group-hover:text-ink"
                    >
                      {String(k + 1).padStart(2, "0")}
                    </span>
                  ))}
                </div>
                <div className="mt-2 text-mono text-[9px] text-muted-foreground">{b.note}</div>
              </div>
              <div className="col-span-12 text-right md:col-span-3">
                <div className="text-mono text-[10px] text-muted-foreground">PER SLOT · 6 MO.</div>
                <div className="font-display text-3xl">₹1,02,542</div>
                <div className="text-mono text-[10px] text-muted-foreground">inc. 18% GST</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── coverage ─────────── */

const ROUTES = [
  "Tirupur Town", "Avinashi Road", "Kangeyam Road", "Dharapuram Road",
  "Palladam Road", "Mangalam Road", "PN Road", "Solipalayam",
  "Mangalam", "Thirumuruganpoondi", "Thekkalur", "Karuvalur",
  "Attayampalayam", "Avinashi", "Sevur", "Festival Areas",
];

// Hand-tuned positions for the animated route map (% of viewBox 100x60)
const ROUTE_POINTS: { name: string; x: number; y: number }[] = [
  { name: "Tirupur Town", x: 8, y: 42 },
  { name: "Avinashi Road", x: 18, y: 36 },
  { name: "Kangeyam Road", x: 26, y: 26 },
  { name: "Dharapuram Road", x: 34, y: 22 },
  { name: "Palladam Road", x: 42, y: 30 },
  { name: "Mangalam Road", x: 48, y: 38 },
  { name: "PN Road", x: 54, y: 44 },
  { name: "Solipalayam", x: 60, y: 40 },
  { name: "Mangalam", x: 66, y: 32 },
  { name: "Thirumuruganpoondi", x: 72, y: 24 },
  { name: "Thekkalur", x: 78, y: 20 },
  { name: "Karuvalur", x: 82, y: 28 },
  { name: "Attayampalayam", x: 86, y: 36 },
  { name: "Avinashi", x: 90, y: 42 },
  { name: "Sevur", x: 94, y: 36 },
  { name: "Festival Areas", x: 96, y: 28 },
];

function RouteAnimation() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  // Build a smooth path through the points
  const pathD = ROUTE_POINTS.reduce((acc, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = ROUTE_POINTS[i - 1];
    const cx = (prev.x + p.x) / 2;
    return `${acc} Q ${cx} ${prev.y}, ${p.x} ${p.y}`;
  }, "");

  return (
    <div className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-background p-5 lg:p-8">
      <div className="flex items-center justify-between">
        <div className="text-mono text-[10px] tracking-[0.18em] text-muted-foreground">
          LIVE ROUTE · 16 STOPS · 20 KM / DAY
        </div>
        <div className="flex items-center gap-2 text-mono text-[10px] text-foreground/70">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--apple-blue)] opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-[color:var(--apple-blue)]" />
          </span>
          ON ROUTE
        </div>
      </div>

      <svg
        ref={ref}
        viewBox="0 0 100 60"
        className="mt-6 w-full"
        preserveAspectRatio="none"
        style={{ height: "min(60vw, 420px)" }}
      >
        <defs>
          <linearGradient id="routeGrad" x1="0" x2="1">
            <stop offset="0%" stopColor="oklch(0.62 0.18 252)" stopOpacity="0.2" />
            <stop offset="50%" stopColor="oklch(0.62 0.18 252)" stopOpacity="1" />
            <stop offset="100%" stopColor="oklch(0.62 0.18 252)" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* subtle grid */}
        {Array.from({ length: 7 }).map((_, i) => (
          <line
            key={`h${i}`}
            x1="0"
            x2="100"
            y1={i * 10}
            y2={i * 10}
            stroke="currentColor"
            strokeOpacity="0.06"
            strokeWidth="0.1"
          />
        ))}

        {/* dashed base route */}
        <path
          d={pathD}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.15"
          strokeWidth="0.35"
          strokeDasharray="0.8 0.8"
        />

        {/* animated colored route */}
        <motion.path
          d={pathD}
          fill="none"
          stroke="url(#routeGrad)"
          strokeWidth="0.7"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatType: "loop", repeatDelay: 0.6 }}
        />

        {/* moving glow trail */}
        <motion.circle
          r="1.6"
          fill="oklch(0.46 0.29 266)"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: [0, 1, 1, 0], offsetDistance: ["0%", "100%"] } : {}}
          transition={{ duration: 6, ease: "linear", repeat: Infinity }}
          style={{ offsetPath: `path("${pathD}")`, filter: "blur(0.6px)" } as React.CSSProperties}
        />

        {/* stops */}
        {ROUTE_POINTS.map((p, i) => (
          <motion.g
            key={p.name}
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 + (i / ROUTE_POINTS.length) * 2.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: `${p.x}px ${p.y}px`, transformBox: "fill-box" as never }}
          >
            <circle cx={p.x} cy={p.y} r="0.9" fill="oklch(0.46 0.29 266)" />
            <motion.circle
              cx={p.x}
              cy={p.y}
              r="0.9"
              fill="none"
              stroke="oklch(0.46 0.29 266)"
              strokeWidth="0.25"
              animate={inView ? { r: [0.9, 2.6, 0.9], opacity: [0.7, 0, 0.7] } : {}}
              transition={{ duration: 2.2, repeat: Infinity, delay: (i % 4) * 0.5, ease: "easeOut" }}
            />
            <text
              x={p.x}
              y={i % 2 === 0 ? p.y - 2 : p.y + 3.5}
              textAnchor="middle"
              fontSize="1.4"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              fill="currentColor"
              fillOpacity="0.7"
            >
              {p.name.toUpperCase()}
            </text>
          </motion.g>
        ))}

        {/* animated van marker */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <motion.g
            initial={{ offsetDistance: "0%" }}
            animate={inView ? { offsetDistance: "100%" } : {}}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
            style={{ offsetPath: `path("${pathD}")`, offsetRotate: "0deg" } as React.CSSProperties}
          >
            <rect x="-1.8" y="-1.2" width="3.6" height="2.4" rx="0.4" fill="oklch(0.16 0 0)" />
            <rect x="-1.5" y="-1" width="2.3" height="1.6" fill="oklch(0.46 0.29 266)" />
            <circle cx="-1" cy="1.2" r="0.35" fill="oklch(0.16 0 0)" />
            <circle cx="1" cy="1.2" r="0.35" fill="oklch(0.16 0 0)" />
          </motion.g>
        </motion.g>
      </svg>

      <div className="mt-4 flex items-center justify-between text-mono text-[10px] text-muted-foreground">
        <span>↺ TIRUPUR TOWN</span>
        <span>20 KM · 5 HRS / BATCH</span>
        <span>FESTIVAL AREAS ↻</span>
      </div>
    </div>
  );
}

function Coverage() {
  return (
    <section id="coverage" className="relative overflow-hidden bg-secondary">
      <div className="relative mx-auto max-w-[1480px] px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-6">
            <p className="text-sm font-medium text-[color:var(--apple-blue)]">Where it moves</p>
            <h2 className="mt-6 text-display text-[clamp(2.4rem,6vw,5.4rem)]">
              All sixteen areas.
              <br />
              <span className="text-italic-display">Every day.</span>
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              The van runs the same full 20 km loop every working day - Avinashi, Kangeyam, Dharapuram, Palladam, PN Road, Thirumuruganpoondi, Thekkalur, Karuvalur, Sevur and back. It is never parked in one location for a day, a week, or a month. Every area, every day.
            </p>

            <div className="mt-10">
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">All 16 stops</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {ROUTES.map((r) => (
                  <span key={r} className="rounded-full border border-foreground/15 bg-background px-3 py-1 text-[12px] text-foreground/80">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <RouteAnimation />

            <div className="mt-6 grid grid-cols-2 gap-4">
              <img src={docPublic1} alt="Public reaction to the LED van in Tirupur" className="aspect-[4/3] w-full rounded-2xl object-cover" />
              <img src={docPublic2} alt="Crowd gathered around the LED roadshow van" className="aspect-[4/3] w-full rounded-2xl object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── vehicle ─────────── */

const SPECS: [string, string][] = [
  ["LED screen", "7.3 ft × 5.2 ft"],
  ["Module", "P4 SMD outdoor"],
  ["Brightness", "5,500 nits"],
  ["Refresh", "≥ 1920 Hz"],
  ["Protection", "IP65 - dust & water resistant"],
  ["Carrier", "Tata Ace Gold"],
  ["Display sides", "Left + Right (passenger / driver)"],
  ["Branding", "Front cabin + rear container wrap"],
];

function Vehicle() {
  return (
    <section id="vehicle" className="mx-auto max-w-[1480px] px-5 py-16 lg:px-8 lg:py-20">
      <div className="grid grid-cols-12 gap-6 lg:items-stretch">
        <div className="col-span-12 flex flex-col gap-3 lg:col-span-7">
          <div className="relative overflow-hidden rounded-sm bg-secondary">
            <img src={docVanLeft} alt="LED roadshow van - passenger side LED screen on Tirupur street" className="aspect-[5/4] w-full object-cover lg:aspect-auto lg:h-[420px]" />
            <div className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-mono text-[10px]">UNIT 01 · TATA ACE GOLD</div>
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-mono text-[10px] text-paper">
              <span className="rounded-sm bg-ink/70 px-2 py-1">7.3 FT</span>
              <span className="rounded-sm bg-ink/70 px-2 py-1">5.2 FT</span>
            </div>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-3">
            <img src={docVanFront} alt="Front cabin of the Tata Ace Gold LED roadshow van" className="aspect-[16/10] w-full rounded-sm object-cover lg:aspect-auto lg:h-full" />
            <img src={docVanRear} alt="Rear container of the LED roadshow van with Angullar Media branding" className="aspect-[16/10] w-full rounded-sm object-cover lg:aspect-auto lg:h-full" />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <Eyebrow n="04" label="THE VEHICLE" />
          <h2 className="mt-4 text-display text-[clamp(2.2rem,5vw,4.2rem)]">
            Built for daylight.
            <br />
            <em className="text-italic-display">Loud at night.</em>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Two large P4 LED screens - one each side - driven at 5,500 nits so they stay legible against the Tirupur sun. The carrier is a compact Tata Ace Gold, narrow enough for inner streets, tall enough to be seen from across a junction.
          </p>

          <dl className="mt-6 divide-y divide-foreground/15 border-y border-foreground/15">
            {SPECS.map(([k, v]) => (
              <div key={k} className="grid grid-cols-12 items-baseline gap-3 py-2.5">
                <dt className="col-span-5 text-mono text-[10px] text-muted-foreground">{k.toUpperCase()}</dt>
                <dd className="col-span-7 font-display text-base">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ─────────── math ─────────── */

function Maths() {
  return (
    <section id="math" className="bg-background">
      <div className="mx-auto max-w-[1480px] px-5 py-12 lg:px-8 lg:py-16">
        <Eyebrow n="05" label="PRICING · ONE NUMBER, ALL IN" />
        <h2 className="mt-4 max-w-3xl text-display text-[clamp(2.4rem,5.5vw,5rem)]">
          The whole campaign,
          <br />
          <span className="text-italic-display">one number.</span>
        </h2>

        {/* Hero price + breakdown */}
        <div className="mt-8 grid grid-cols-12 gap-8 lg:gap-16">
          <div className="col-span-12 lg:col-span-7">
            <div className="flex items-start gap-2">
              <span className="mt-3 font-display text-[clamp(2.4rem,5vw,4rem)] text-foreground/35">₹</span>
              <div className="font-display text-[clamp(4rem,13vw,11rem)] leading-[0.9] tracking-tight">
                1,02,542
              </div>
            </div>
            <div className="mt-4 text-mono text-[11px] tracking-[0.2em] text-muted-foreground">
              158 DAYS · ALL IN · INCL. 18% GST
            </div>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              That is the full price for half a year of a moving LED billboard, seen across all of Tirupur every single day. For context, one new hire on ₹600/day runs about ₹1,08,000 over the same six months - and only ever sits in one place.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <dl className="divide-y divide-foreground/15 border-y border-foreground/15">
              {[
                ["PER DAY, PER SLOT", "₹550"],
                ["PER MONTH", "₹17,090"],
                ["158 DAYS, BEFORE TAX", "₹86,900"],
                ["GST AT 18%", "₹15,642"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between py-4">
                  <dt className="text-mono text-[11px] tracking-[0.18em] text-muted-foreground">{k}</dt>
                  <dd className="font-display text-xl">{v}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between py-5">
                <dt className="text-mono text-[11px] tracking-[0.18em] text-foreground">TOTAL PAYABLE</dt>
                <dd className="font-display text-2xl text-[color:var(--apple-blue)]">₹1,02,542</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Massive comparison */}
        <div className="mt-24">
          <Eyebrow n="-" label="PUT IT NEXT TO A SALARY" />
          <h3 className="mt-5 max-w-3xl text-display text-[clamp(1.8rem,3.5vw,3rem)]">
            One <em className="text-italic-display">worker</em>. One <em className="text-italic-display">van</em>. Same money.
          </h3>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Worker */}
            <div className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-secondary p-8 lg:p-10">
              <div className="text-mono text-[10px] tracking-[0.22em] text-muted-foreground">A NEW HIRE · 6 MONTHS</div>
              <div className="mt-6 font-display text-[clamp(3rem,8vw,6rem)] leading-none text-foreground/55">
                ₹1,08,000
              </div>
              <div className="mt-3 text-sm text-muted-foreground">₹600 / day · 30 days × 6 months</div>
              <ul className="mt-8 space-y-3 text-sm text-foreground/70">
                <li>Reaches one customer at a time</li>
                <li>Sits inside one shop, all day</li>
                <li>Sick days, leave, attrition</li>
                <li>No record of who actually saw your brand</li>
              </ul>
              <div className="mt-10 h-2 w-full rounded-full bg-foreground/10">
                <div className="h-full rounded-full bg-foreground/40" style={{ width: "12%" }} />
              </div>
              <div className="mt-2 text-mono text-[10px] text-muted-foreground">REACH INDEX · 12</div>
            </div>

            {/* Van */}
            <div className="relative overflow-hidden rounded-3xl bg-foreground p-8 text-background lg:p-10">
              <div
                aria-hidden
                className="absolute inset-0 opacity-30"
                style={{
                  background:
                    "radial-gradient(80% 60% at 80% 0%, color-mix(in oklab, var(--color-apple-blue) 80%, transparent), transparent 60%)",
                }}
              />
              <div className="relative">
                <div className="text-mono text-[10px] tracking-[0.22em] text-[color:var(--apple-blue)] brightness-200">
                  ONE LED SLOT · 6 MONTHS
                </div>
                <div className="mt-6 font-display text-[clamp(3.5rem,10vw,7.5rem)] leading-none">
                  ₹1,02,542
                </div>
                <div className="mt-3 text-sm text-background/70">₹550 / day · 158 days · GST in</div>
                <ul className="mt-8 space-y-3 text-sm text-background/85">
                  <li className="flex items-start gap-2"><Check className="mt-0.5 size-4 text-[color:var(--apple-blue)] brightness-200" /> Seen by thousands across all 16 areas, every day</li>
                  <li className="flex items-start gap-2"><Check className="mt-0.5 size-4 text-[color:var(--apple-blue)] brightness-200" /> 20 km on road, daily - never parked</li>
                  <li className="flex items-start gap-2"><Check className="mt-0.5 size-4 text-[color:var(--apple-blue)] brightness-200" /> 30 plays per day in your batch, minimum</li>
                  <li className="flex items-start gap-2"><Check className="mt-0.5 size-4 text-[color:var(--apple-blue)] brightness-200" /> Free creative changes × 3, full HD playback</li>
                </ul>
                <div className="mt-10 h-2 w-full rounded-full bg-background/15">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-[color:var(--apple-blue)]"
                  />
                </div>
                <div className="mt-2 text-mono text-[10px] text-background/60">REACH INDEX · 100+</div>
              </div>
            </div>
          </div>

          <p className="mt-8 max-w-2xl text-sm text-muted-foreground">
            Same six months. Same outflow. One is paid to sit. The other is paid to move - covering 20 km of Tirupur every working day.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────── roadmap ─────────── */

const MONTHS = [
  { m: "JUL", note: "Launch · same 20 km daily loop begins" },
  { m: "AUG", note: "Every area, every day · monsoon rotation" },
  { m: "SEP", note: "Festival overlay · Vinayagar Chaturthi" },
  { m: "OCT", note: "Every area, every day · Diwali retail" },
  { m: "NOV", note: "Every area, every day · year-end push" },
  { m: "DEC", note: "Final 22 days · evening peak hours" },
];

function Roadmap() {
  return (
    <section className="mx-auto max-w-[1480px] px-5 py-20 lg:px-8 lg:py-24">
      <Eyebrow n="06" label="SIX MONTHS · ONE ARC" />
      <h2 className="mt-6 text-display text-[clamp(2.2rem,5vw,4.4rem)]">
        The roadmap is a <em className="text-italic-display">road</em>.
      </h2>

      <div className="mt-12 overflow-x-auto">
        <div className="grid min-w-[860px] grid-cols-6 gap-px bg-foreground/20">
          {MONTHS.map((m, i) => (
            <motion.div
              key={m.m}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative bg-background p-5"
            >
              <div className="text-mono text-[10px] text-muted-foreground">/M{String(i + 1).padStart(2, "0")}</div>
              <div className="mt-1 font-display text-4xl">{m.m}</div>
              <div className="mt-1 text-mono text-[10px] text-acid-foreground/70">2026</div>
              <div className="mt-4 h-1 w-full bg-foreground/10">
                <div className="h-full bg-acid" style={{ width: `${(i + 1) * 16}%` }} />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{m.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── terms ─────────── */

const TERMS = [
  "Strictly no refunds - under any circumstances, regardless of amount. Bookings are final.",
  "GST bill is mandatory for all transactions. We do not issue cash bills.",
  "Payments accepted only via Net Banking, Cheque, or UPI.",
  "Slot is confirmed only after full payment. Part payments are not treated as a booking.",
  "Three free ad video changes per campaign. ₹1,500 processing fee per change after that.",
  "Vehicle does not operate on weekends (Sat / Sun) - used for maintenance during the 6-month run.",
  "Temporary interruptions possible due to technical or weather issues. We resume as soon as possible.",
  "Client is fully responsible for ad content provided - including any legal or copyright claims.",
  "Final ad video is shared for approval before campaign starts. Once approved, content complaints are not accepted.",
  "Campaign begins within agreed timeline after full payment and final approval.",
  "We do not guarantee specific outcomes (sales, enquiries). We guarantee visibility & reach.",
  "Booked slot cannot be transferred to another business or person.",
  "All approvals & changes are confirmed over WhatsApp for proof & record.",
  "Disputes fall under the jurisdiction of Tirupur courts only.",
  "Angullar Media may use your name & creatives for portfolio, marketing & social.",
];

function Terms() {
  return (
    <section className="border-y border-foreground/20 bg-secondary/40">
      <div className="mx-auto max-w-[1480px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4">
            <Eyebrow n="07" label="FINE PRINT, IN PLAIN ENGLISH" />
            <h2 className="mt-6 text-display text-[clamp(2rem,4.5vw,3.8rem)]">
              Read this <em className="text-italic-display">before</em> you sign.
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Fifteen terms. No legalese. By making payment you agree to all of them.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <ul className="space-y-4 border-t border-foreground/15 pt-6">
              {TERMS.map((t, i) => (
                <li key={i} className="grid grid-cols-[2rem_1fr] gap-3 text-[15px] leading-relaxed text-foreground/85">
                  <span className="text-mono text-[11px] tracking-[0.18em] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── closing CTA ─────────── */

function Closing() {
  return (
    <section id="book" className="relative overflow-hidden bg-foreground text-background">
      <div className="mx-auto max-w-5xl px-5 py-20 text-center lg:py-28">
        <p className="text-sm font-medium text-[color:var(--apple-blue)] brightness-150">Final call · Campaign 001</p>
        <h2 className="mt-3 text-display text-[clamp(2.8rem,8vw,7rem)]">
          Be one of <span className="text-italic-display brightness-150">the thirty.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-background/75">
          Thirty slots - ten per batch. Once they're booked, the campaign goes on road and the dossier closes. Send us a brief and we'll hold a slot for 48 hours while you decide.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://wa.me/919999999999"
            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--apple-blue)] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Request a proposal
            <ArrowRight className="size-4" />
          </a>
          <a
            href="tel:+919999999999"
            className="inline-flex items-center gap-2 rounded-full border border-background/25 px-6 py-3 text-sm font-medium text-background hover:bg-background/10"
          >
            Call us
          </a>
        </div>
        <div className="mt-5 text-xs text-background/55">
          Replies typically within 2 hours · Mon–Sat
        </div>
        <div className="mx-auto mt-20 grid max-w-3xl grid-cols-2 gap-4 border-t border-background/15 pt-10 text-xs text-background/60 md:grid-cols-4">
          <div><div className="text-background/40">Campaign</div><div className="text-background">Q3–Q4 / 2026</div></div>
          <div><div className="text-background/40">Units live</div><div className="text-background">01</div></div>
          <div><div className="text-background/40">Slots open</div><div className="text-background">30 / 30</div></div>
          <div><div className="text-background/40">Start</div><div className="text-background">Jul · 2026</div></div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── colophon ─────────── */

function Colophon() {
  return (
    <footer className="bg-background text-foreground">
      <div className="mx-auto max-w-[1480px] px-5 py-14 lg:px-8">
        <div className="grid grid-cols-12 gap-6 border-b border-foreground/20 pb-10">
          <div className="col-span-12 md:col-span-5">
            <img src={logo9Asset.url} alt="Angullar Media" className="h-12 w-auto" />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              An outdoor media studio building the first city-wide LED roadshow campaign in Tirupur.
            </p>
          </div>
          <div className="col-span-6 md:col-span-2">
            <div className="text-mono text-[10px] text-muted-foreground">DOSSIER</div>
            <ul className="mt-3 space-y-1 text-sm">
              <li><a href="#campaign" className="hover:text-acid-foreground">The pitch</a></li>
              <li><a href="#batches" className="hover:text-acid-foreground">Batches</a></li>
              <li><a href="#coverage" className="hover:text-acid-foreground">Coverage</a></li>
              <li><a href="#vehicle" className="hover:text-acid-foreground">Vehicle</a></li>
              <li><a href="#math" className="hover:text-acid-foreground">The math</a></li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-2">
            <div className="text-mono text-[10px] text-muted-foreground">REACH</div>
            <ul className="mt-3 space-y-1 text-sm">
              <li>WhatsApp</li>
              <li>Instagram</li>
              <li>Tirupur Office</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-mono text-[10px] text-muted-foreground">
          <div>© 2026 ANGULLAR MEDIA · ALL RIGHTS RESERVED</div>
          <div>ISSUE 001 - A MOVING LANDMARK</div>
        </div>
      </div>
    </footer>
  );
}
