import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Bell,
  Bike,
  CalendarDays,
  CarFront,
  ChevronRight,
  Compass,
  Gauge,
  Heart,
  Home,
  Map,
  Moon,
  Route,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Sun,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import "./styles.css";

const navItems = ["Home", "Community", "Rides", "Events", "Marketplace", "Garage", "Profile"];

const dockItems = [
  [Home, "Home"],
  [Compass, "Explore"],
  [Users, "Riders"],
  [ShieldCheck, "Clubs"],
  [Route, "Routes"],
  [CalendarDays, "Events"],
  [Bell, "Notifications"],
  [Settings, "Settings"],
];

const moments = [
  {
    title: "Pacific Glass Run",
    image: "/images/moment-coastal.png",
    note: "AI remastered from ride telemetry and photo memories",
    meta: "142 mi · Ocean air · 18 riders",
  },
  {
    title: "Neon District Sprint",
    image: "/images/moment-neon-city.png",
    note: "Generated cinematic highlight from night route data",
    meta: "61 mi · Night ride · 4.9 pulse",
  },
  {
    title: "Canyon Dawn Loop",
    image: "/images/moment-canyon.png",
    note: "AI ride card built from GPS history and weather",
    meta: "238 mi · Sunrise · Adventure class",
  },
];

const marketplace = [
  ["Ducati Streetfighter V4", "$24,900", "4.98", "/images/moment-neon-city.png"],
  ["Aero Carbon Helmet", "$680", "4.92", "/images/hero-mountain-ride.png"],
  ["Expedition Gear Kit", "$1,240", "4.88", "/images/moment-canyon.png"],
  ["Chrome Touring Pack", "$420", "4.81", "/images/moment-coastal.png"],
];

const garage = [
  ["Panigale V4 S", "8,420 mi", "May 12, 2026", "Akrapovic exhaust, forged wheels"],
  ["BMW R 1250 GS", "18,900 mi", "April 27, 2026", "Aux lights, nav tower, hard panniers"],
  ["Zero SR/S", "5,114 mi", "June 2, 2026", "Fast charge module, carbon screen"],
];

function GlassCard({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, rotateX: 1.2, rotateY: -1.4 }}
      className={`glass-card ${className}`}
    >
      {children}
    </motion.div>
  );
}

function MagneticButton({ children, className = "" }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 14 });
  const springY = useSpring(y, { stiffness: 180, damping: 14 });

  return (
    <motion.button
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.16);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.16);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x: springX, y: springY }}
      className={`magnetic-button ${className}`}
    >
      {children}
    </motion.button>
  );
}

function CursorLight() {
  const [pos, setPos] = useState({ x: 50, y: 20 });

  useEffect(() => {
    const onMove = (event) => setPos({ x: event.clientX, y: event.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return <div className="cursor-light" style={{ left: pos.x, top: pos.y }} />;
}

function Header({ theme, setTheme }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-4 py-4 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/12 bg-black/30 px-4 py-3 shadow-glass backdrop-blur-2xl">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-full border border-cyan-300/30 bg-cyan-300/15 text-cyan-100 shadow-glow">
            <Bike size={22} />
          </div>
          <span className="text-lg font-semibold tracking-wide text-white">RideSphere</span>
        </div>
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a key={item} className="rounded-full px-4 py-2 text-sm text-white/68 transition hover:bg-white/10 hover:text-white" href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button className="icon-button" aria-label="Search">
            <Search size={18} />
          </button>
          <button className="icon-button" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <MagneticButton className="hidden sm:flex">
            <Zap size={17} />
            Login
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}

function Dock() {
  return (
    <aside className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 rounded-[36px] border border-white/12 bg-white/8 p-3 shadow-glass backdrop-blur-2xl xl:flex">
      {dockItems.map(([Icon, label]) => (
        <button key={label} className="dock-button" aria-label={label} title={label}>
          <Icon size={20} />
        </button>
      ))}
    </aside>
  );
}

function SearchSystem() {
  const filters = [
    ["Location", "Himalayan pass"],
    ["Bike Type", "Adventure / sport"],
    ["Ride Distance", "50-250 miles"],
    ["Experience", "Intermediate+"],
  ];
  return (
    <div className="grid gap-3 rounded-[32px] border border-white/16 bg-black/28 p-3 backdrop-blur-2xl md:grid-cols-4">
      {filters.map(([label, value]) => (
        <div key={label} className="rounded-[24px] bg-white/10 px-4 py-3">
          <p className="text-xs uppercase tracking-[0.22em] text-cyan-100/58">{label}</p>
          <p className="mt-1 text-sm font-medium text-white">{value}</p>
        </div>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen px-4 pb-12 pt-28 md:px-8 md:pt-32">
      <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[1.35fr_0.65fr]">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="hero-panel relative min-h-[660px] overflow-hidden rounded-[46px] border border-white/16 shadow-glass"
        >
          <img className="absolute inset-0 h-full w-full object-cover" src="/images/hero-mountain-ride.png" alt="Futuristic motorcycle on a mountain road at sunset" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,5,12,.88),rgba(8,10,22,.34)_55%,rgba(4,5,12,.72)),linear-gradient(0deg,rgba(4,5,12,.8),transparent_45%)]" />
          <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="pill"><Sparkles size={15} /> Premium rider network</span>
              <span className="pill"><Gauge size={15} /> Live telemetry</span>
            </div>
            <div className="max-w-3xl">
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="text-6xl font-semibold leading-[0.92] text-white md:text-8xl"
              >
                Ride Beyond Limits
              </motion.h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-white/76">
                Connect with riders, discover routes, join events, and share unforgettable journeys.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticButton>
                  Start riding
                  <ChevronRight size={18} />
                </MagneticButton>
                <button className="secondary-button">
                  <Map size={18} />
                  Explore routes
                </button>
              </div>
            </div>
            <SearchSystem />
          </div>
        </motion.div>

        <div className="grid gap-7">
          <LoginPanel />
          <FeaturedRider />
          <TrendingRide />
        </div>
      </div>
    </section>
  );
}

function LoginPanel() {
  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow">New Login</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Rider access</h2>
        </div>
        <div className="grid h-12 w-12 place-items-center rounded-full bg-cyan-300/18 text-cyan-100">
          <ShieldCheck />
        </div>
      </div>
      <div className="mt-5 grid gap-3">
        <input className="input" placeholder="Rider ID or email" />
        <input className="input" placeholder="Passcode" type="password" />
        <div className="grid grid-cols-2 gap-3">
          <button className="secondary-button justify-center">Join club</button>
          <MagneticButton className="justify-center">Login</MagneticButton>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between rounded-[24px] bg-white/8 p-3 text-sm text-white/70">
        <span>Biometric garage sync</span>
        <span className="text-cyan-100">Ready</span>
      </div>
    </GlassCard>
  );
}

function FeaturedRider() {
  return (
    <GlassCard className="p-6" delay={0.08}>
      <p className="eyebrow">Featured rider</p>
      <div className="mt-4 flex items-center gap-4">
        <div className="avatar">AR</div>
        <div>
          <h3 className="text-xl font-semibold text-white">Ariana Reyes</h3>
          <p className="text-sm text-white/62">BMW M 1000 RR</p>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 text-center">
        {["918 rides", "Apex rank", "4.96 score"].map((item) => (
          <span key={item} className="rounded-[22px] bg-white/8 px-3 py-3 text-sm text-white/74">{item}</span>
        ))}
      </div>
    </GlassCard>
  );
}

function TrendingRide() {
  return (
    <GlassCard className="overflow-hidden" delay={0.14}>
      <img className="h-44 w-full object-cover" src="/images/moment-canyon.png" alt="Desert canyon motorcycle route" />
      <div className="p-6">
        <p className="eyebrow">Trending ride</p>
        <h3 className="mt-2 text-xl font-semibold text-white">Canyon Dawn Loop</h3>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-white/74">
          <span>238 mi</span>
          <span>Advanced</span>
          <span>41 riders</span>
          <span className="flex items-center gap-1"><Star size={15} className="text-cyan-200" />4.9</span>
        </div>
      </div>
    </GlassCard>
  );
}

function MapPanel() {
  const path = "M 38 260 C 112 218, 128 142, 220 154 S 310 260, 410 198 S 522 82, 646 120";
  return (
    <GlassCard id="rides" className="p-6 lg:col-span-2">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Riding history map</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Live GPS route previews</h2>
        </div>
        <div className="flex gap-2">
          <button className="chip active">History</button>
          <button className="chip">New route</button>
          <button className="chip">Heatmap</button>
        </div>
      </div>
      <div className="map-surface mt-6">
        <svg viewBox="0 0 690 320" className="h-full w-full">
          <defs>
            <linearGradient id="routeGradient" x1="0" x2="1">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="55%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#f4f4f5" />
            </linearGradient>
          </defs>
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M ${30 + i * 78} 0 V 320`} stroke="rgba(255,255,255,.06)" />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <path key={i} d={`M 0 ${40 + i * 62} H 690`} stroke="rgba(255,255,255,.06)" />
          ))}
          <motion.path d={path} fill="none" stroke="rgba(125,211,252,.2)" strokeWidth="20" strokeLinecap="round" />
          <motion.path
            d={path}
            fill="none"
            stroke="url(#routeGradient)"
            strokeWidth="5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          />
          {[["38", "260"], ["220", "154"], ["410", "198"], ["646", "120"]].map(([cx, cy], i) => (
            <motion.circle key={cx} cx={cx} cy={cy} r="9" fill="#0b1220" stroke="#7dd3fc" strokeWidth="4" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.35 + i * 0.16 }} />
          ))}
        </svg>
        <div className="map-stat left-5 top-5">
          <span>Last ride</span>
          <strong>238 mi</strong>
        </div>
        <div className="map-stat bottom-5 right-5">
          <span>Avg lean</span>
          <strong>33°</strong>
        </div>
      </div>
    </GlassCard>
  );
}

function CommunityHub() {
  return (
    <GlassCard id="community" className="p-6">
      <p className="eyebrow">Live Ride Activity</p>
      <h2 className="mt-2 text-3xl font-semibold text-white">Community hub</h2>
      <div className="mt-6 grid gap-3">
        {[
          ["Riders online", "18,204", Users],
          ["Active group rides", "342", Route],
          ["Weather", "72°F · clear", Sun],
          ["Ride stats", "1.8M mi today", Gauge],
        ].map(([label, value, Icon]) => (
          <div key={label} className="hub-row">
            <Icon size={20} />
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

function EventCard() {
  return (
    <GlassCard id="events" className="overflow-hidden">
      <img src="/images/moment-coastal.png" alt="Coastal motorcycle event" className="h-52 w-full object-cover" />
      <div className="p-6">
        <p className="eyebrow">Upcoming events</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">Sunset Ridge Rally</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-white/72">
          <span>Jun 28, 2026</span>
          <span>Big Sur, CA</span>
          <span>620 registered</span>
          <span>Luxury touring</span>
        </div>
        <MagneticButton className="mt-5 w-full justify-center">Join event</MagneticButton>
      </div>
    </GlassCard>
  );
}

function MomentsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">AI ride memories</p>
          <h2 className="mt-2 text-4xl font-semibold text-white">Previous ride moments</h2>
        </div>
        <button className="secondary-button"><Sparkles size={18} /> Generate moment</button>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {moments.map((moment, index) => (
          <GlassCard key={moment.title} className="moment-card overflow-hidden" delay={index * 0.08}>
            <img src={moment.image} alt={moment.title} className="h-64 w-full object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-white">{moment.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/64">{moment.note}</p>
              <p className="mt-4 text-sm text-cyan-100/82">{moment.meta}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

function Marketplace() {
  return (
    <section id="marketplace" className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="eyebrow">Marketplace</p>
          <h2 className="mt-2 text-4xl font-semibold text-white">Premium rider gear</h2>
        </div>
        <ShoppingBag className="text-cyan-100" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {marketplace.map(([name, price, rating, image], index) => (
          <GlassCard key={name} className="overflow-hidden" delay={index * 0.05}>
            <img className="h-40 w-full object-cover" src={image} alt={name} />
            <div className="p-5">
              <h3 className="min-h-12 text-lg font-semibold text-white">{name}</h3>
              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="font-semibold text-cyan-100">{price}</span>
                <span className="flex items-center gap-1 text-white/70"><Star size={14} />{rating}</span>
              </div>
              <button className="mt-4 w-full rounded-full bg-white/10 px-4 py-3 text-sm text-white transition hover:bg-white/16">Quick view</button>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

function Garage() {
  return (
    <section id="garage" className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <div className="mb-6">
        <p className="eyebrow">Digital garage</p>
        <h2 className="mt-2 text-4xl font-semibold text-white">Your bike collection</h2>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {garage.map(([model, mileage, service, mods], index) => (
          <GlassCard key={model} className="p-6" delay={index * 0.07}>
            <div className="flex items-center justify-between">
              <div className="grid h-14 w-14 place-items-center rounded-[22px] bg-cyan-300/15 text-cyan-100"><CarFront /></div>
              <button className="icon-button" aria-label="Service"><Wrench size={18} /></button>
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-white">{model}</h3>
            <div className="mt-5 grid gap-3 text-sm text-white/70">
              <p>Mileage: <span className="text-white">{mileage}</span></p>
              <p>Last service: <span className="text-white">{service}</span></p>
              <p>Mods: <span className="text-white">{mods}</span></p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

function Counter({ value }) {
  const [shown, setShown] = useState("0");
  useEffect(() => {
    const numeric = parseFloat(value);
    let frame;
    const start = performance.now();
    const step = (time) => {
      const progress = Math.min((time - start) / 1200, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setShown(`${Math.round(numeric * eased)}${value.replace(/[0-9.]/g, "")}`);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return shown;
}

function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <GlassCard className="grid gap-6 p-7 md:grid-cols-4 md:p-10">
        {["250K+ Riders", "45K+ Routes", "12K+ Events", "1M+ Ride Photos"].map((stat) => {
          const [value, ...label] = stat.split(" ");
          return (
            <div key={stat} className="text-center md:text-left">
              <p className="text-5xl font-semibold text-white"><Counter value={value} /></p>
              <p className="mt-2 text-sm uppercase tracking-[0.22em] text-white/52">{label.join(" ")}</p>
            </div>
          );
        })}
      </GlassCard>
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState("dark");
  const themeClass = useMemo(() => (theme === "light" ? "theme-light" : "theme-dark"), [theme]);

  return (
    <main className={`min-h-screen overflow-hidden font-display ${themeClass}`}>
      <CursorLight />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,.22),transparent_30%),radial-gradient(circle_at_88%_20%,rgba(168,85,247,.2),transparent_30%),linear-gradient(135deg,#03050b,#11131d_45%,#05070d)]" />
      <Header theme={theme} setTheme={setTheme} />
      <Dock />
      <Hero />
      <section className="mx-auto grid max-w-7xl gap-7 px-4 py-10 md:px-8 lg:grid-cols-3">
        <MapPanel />
        <CommunityHub />
        <EventCard />
        <GlassCard className="p-6 lg:col-span-2">
          <p className="eyebrow">Route intelligence</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">AI suggests a dusk mountain ride based on your riding history.</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {["Low traffic", "Clear weather", "3 friends nearby"].map((item) => (
              <div key={item} className="rounded-[26px] border border-white/10 bg-white/8 p-5 text-white/76">
                <Heart className="mb-4 text-cyan-100" size={21} />
                {item}
              </div>
            ))}
          </div>
        </GlassCard>
      </section>
      <MomentsSection />
      <Marketplace />
      <Garage />
      <Stats />
      <footer className="px-4 pb-10 pt-4 text-center text-sm text-white/42">RideSphere · luxury community platform for riders and explorers</footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
