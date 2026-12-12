"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

const projects = [
  {
    title: "Krishi Darpan",
    tag: "Team project · Deployed",
    desc: "AI crop disease detection app with farmer and officer roles, weather risk, and a verified treatment advisory. Low-confidence results go to an agriculture officer for review.",
    stack: ["React", "PostgreSQL", "React Leaflet", "Recharts"],
    live: "", // paste live URL
    github: "", // paste repo URL
  },
  {
    title: "Real-Time Collaborative Code Editor",
    tag: "In progress",
    desc: "Live multi-user editing with Yjs CRDT over WebSockets.",
    stack: ["Yjs", "Monaco", "Socket.io", "Node.js", "MongoDB"],
    live: "",
    github: "",
  },
  {
    title: "E-Commerce Website",
    tag: "In progress",
    desc: "MERN stack website with online payments.",
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    live: "",
    github: "",
  },
];

const experience = [
  { type: "Internship", title: "Web Development Intern", org: "CodeSoft" },
  { type: "Training", title: "Machine Learning and Data Science", org: "Summer training program" },
];

const skills = [
  { group: "Frontend", items: ["React.js", "Next.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Socket.io"] },
  { group: "Database", items: ["MongoDB"] },
  { group: "Tools", items: ["Git", "GitHub"] },
  { group: "Programming", items: ["C++"] },
];

const marqueeItems = ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Tailwind CSS", "Git", "C++"];
const roles = ["Full-Stack Web Developer", "React + Node.js Builder", "Problem Solver (250+ LeetCode)"];
const sections = ["home", "experience", "projects", "skills", "contact"];
const EMAIL = "sakshamyadav1703@gmail.com";
const LEETCODE = "https://leetcode.com/u/sakshamyadav1703/";
const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent("Opportunity for Saksham Yadav")}`;
const PAD = "px-6 sm:px-10 lg:px-16 xl:px-24";

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

function Typewriter({ words }: { words: string[] }) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === word) delay = 1400;
    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((n) => n + 1);
      } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);
  return (
    <span>
      {text}
      <span className="ml-1 inline-block h-6 w-[3px] animate-pulse bg-[#8de08f] align-middle" />
    </span>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1400, 1);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

/* Full-page glow that follows the cursor + a small ring that grows over links and buttons */
function CursorFx() {
  const glow = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;
    const onMove = (e: globalThis.MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (glow.current)
        glow.current.style.background = `radial-gradient(650px circle at ${x}px ${y}px, rgba(141,224,143,0.10), transparent 60%)`;
      const hot = e.target instanceof Element && e.target.closest("a, button");
      if (ring.current) ring.current.dataset.hot = hot ? "1" : "0";
    };
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <>
      <div ref={glow} className="pointer-events-none fixed inset-0 z-0" />
      <div
        ref={ring}
        data-hot="0"
        style={{ transform: "translate(-100px, -100px)" }}
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-9 w-9 rounded-full border border-[#8de08f]/60 transition-[scale,background-color] duration-200 data-[hot=1]:scale-150 data-[hot=1]:bg-[#8de08f]/10 [@media(hover:hover)]:block"
      />
    </>
  );
}

/* Buttons that lean toward the cursor */
function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0px, 0px)";
  };
  return (
    <div onMouseMove={onMove} onMouseLeave={onLeave} className="-m-2 inline-block p-2">
      <div ref={ref} className="transition-transform duration-200 ease-out">
        {children}
      </div>
    </div>
  );
}

function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div
      onMouseMove={onMove}
      className={`group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-[#8de08f]/40 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(400px circle at var(--x) var(--y), rgba(141,224,143,0.13), transparent 60%)" }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

/* 3D tilt with a moving light reflection */
function TiltCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateY(${(px - 0.5) * 16}deg) rotateX(${(0.5 - py) * 16}deg) scale(1.02)`;
    if (glare.current) {
      glare.current.style.opacity = "1";
      glare.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.22), transparent 55%)`;
    }
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)";
    if (glare.current) glare.current.style.opacity = "0";
  };
  return (
    <div onMouseMove={onMove} onMouseLeave={onLeave} className="float">
      <div ref={ref} className="relative transition-transform duration-200 ease-out">
        {children}
        <div ref={glare} className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 transition-opacity duration-300" />
      </div>
    </div>
  );
}

function Heading({ label, title, note }: { label: string; title: string; note: string }) {
  return (
    <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#8de08f]">{label}</p>
        <h2 className="mt-3 text-5xl font-extrabold tracking-tighter text-white md:text-6xl">{title}</h2>
      </div>
      <p className="max-w-xs text-sm text-zinc-400">{note}</p>
    </Reveal>
  );
}

export default function Home() {
  const barRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("home");
  const [copied, setCopied] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.width = `${h > 0 ? (window.scrollY / h) * 100 : 0}%`;
      setShowTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = sections.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const pill = "rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-[#8de08f]/60 hover:text-white";
  const solid = "rounded-full bg-[#8de08f] px-6 py-3 text-sm font-bold text-black transition hover:brightness-110";

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#050d0a] text-zinc-200">
      {/* Page-wide background: grid, soft green lights and the cursor glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 30%, black 20%, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, black 20%, transparent 78%)",
        }}
      />
      <div className="pointer-events-none fixed -left-40 top-10 z-0 h-[26rem] w-[26rem] animate-[float_9s_ease-in-out_infinite] rounded-full bg-[#8de08f]/10 blur-3xl" />
      <div className="pointer-events-none fixed -right-40 bottom-0 z-0 h-[26rem] w-[26rem] animate-[float_11s_ease-in-out_infinite] rounded-full bg-emerald-400/10 blur-3xl" />
      <CursorFx />

      <div ref={barRef} className="fixed left-0 top-0 z-50 h-[3px] w-0 bg-[#8de08f]" />

      <nav className="fixed top-0 z-40 w-full border-b border-white/5 bg-[#050d0a]/70 backdrop-blur">
        <div className={`flex w-full items-center justify-between py-4 ${PAD}`}>
          <a href="#home" className="font-bold text-white">
            Saksham <span className="text-[#8de08f]">Yadav</span>
          </a>
          <div className="hidden gap-8 text-sm md:flex">
            {sections.slice(1, 4).map((s) => (
              <a key={s} href={`#${s}`} className={`capitalize transition ${active === s ? "text-[#8de08f]" : "text-zinc-400 hover:text-white"}`}>
                {s}
              </a>
            ))}
          </div>
          <a href="#contact" className="text-sm font-semibold text-[#8de08f]">
            Let&apos;s talk ↗
          </a>
        </div>
      </nav>

      <main className={`relative z-10 w-full ${PAD}`}>
        {/* Hero */}
        <section id="home" className="flex min-h-screen scroll-mt-24 items-center pb-10 pt-28">
          <div className="grid w-full items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#8de08f]">● Seeking web development internships</p>
              <h1 className="mt-6 text-7xl font-black leading-[0.9] tracking-tighter text-white md:text-8xl xl:text-[8.5rem]">
                Saksham
                <br />
                <span className="text-[#8de08f]">Yadav</span>
              </h1>
              <p className="mt-8 h-8 text-2xl font-semibold text-white xl:text-3xl">
                <Typewriter words={roles} />
              </p>
              <p className="mt-4 max-w-xl text-zinc-400 xl:text-lg">
                B.Tech IT student building full-stack web experiences with React, Node.js and MongoDB.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                <Magnetic>
                  <a href="/Saksham_Yadav_Resume.pdf" target="_blank" className={solid}>Resume ↓</a>
                </Magnetic>
                <Magnetic>
                  <a href="https://github.com/sakshamyadav1703" target="_blank" className={pill}>GitHub ↗</a>
                </Magnetic>
                <Magnetic>
                  <a href="https://www.linkedin.com/in/sakshamyadav1703/" target="_blank" className={pill}>LinkedIn ↗</a>
                </Magnetic>
                {LEETCODE && (
                  <Magnetic>
                    <a href={LEETCODE} target="_blank" className={pill}>LeetCode ↗</a>
                  </Magnetic>
                )}
              </div>
              <div className="mt-12 flex gap-10">
                {[
                  { to: 250, suffix: "+", label: "LeetCode problems" },
                  { to: 3, suffix: "", label: "Full-stack projects" },
                  { to: 1, suffix: "", label: "Deployed team app" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-3xl font-extrabold text-white">
                      <Counter to={s.to} suffix={s.suffix} />
                    </p>
                    <p className="text-xs text-zinc-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mx-auto w-full max-w-xs sm:max-w-sm lg:mr-0 lg:justify-self-end">
              <TiltCard>
                <div className="relative">
                  <div className="absolute -inset-3 rounded-[2.5rem] bg-[#8de08f]/20 blur-3xl" />
                  <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#07130e]">
                    <Image
                      src="/photo.jpg"
                      alt="Saksham Yadav"
                      width={900}
                      height={1100}
                      priority
                      className="h-[380px] w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-[440px] xl:h-[500px]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050d0a] via-[#050d0a]/80 to-transparent p-5 pt-14">
                      <p className="font-mono text-[11px] text-[#8de08f]">technologies.ts</p>
                      <pre className="mt-1 overflow-x-auto font-mono text-[11px] text-zinc-300">{`const focus = ["React.js", "Next.js", "Node.js", "MongoDB"];`}</pre>
                    </div>
                  </div>
                  <div className="absolute -left-4 top-8 animate-[float_5s_ease-in-out_infinite] rounded-full border border-[#8de08f]/30 bg-[#050d0a]/85 px-4 py-2 text-xs font-semibold text-[#8de08f] backdrop-blur sm:-left-8">
                    ● Open to internships
                  </div>
                  <div className="absolute -right-3 bottom-28 animate-[float_6s_ease-in-out_infinite] rounded-full border border-white/15 bg-[#050d0a]/85 px-4 py-2 text-xs font-semibold text-white backdrop-blur [animation-delay:1.5s] sm:-right-6">
                    250+ problems solved
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* Tech strip */}
        <div className="-mx-6 overflow-hidden border-y border-white/5 py-5 sm:-mx-10 lg:-mx-16 xl:-mx-24">
          <div className="marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-sm text-zinc-500">
            {[...marqueeItems, ...marqueeItems].map((t, i) => (
              <span key={i} className="flex items-center gap-10 transition hover:text-[#8de08f]">
                {t}
                <span className="text-[#8de08f]/60">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Experience */}
        <section id="experience" className="scroll-mt-24 py-24">
          <Heading label="Experience" title="Learning by building" note="Web development experience and technical training." />
          <div className="grid gap-6 md:grid-cols-2">
            {experience.map((x, i) => (
              <Reveal key={x.title} delay={i * 120}>
                <SpotlightCard className="p-8">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#8de08f]">0{i + 1} / {x.type}</p>
                  <h3 className="mt-6 text-2xl font-bold text-white">{x.title}</h3>
                  <p className="mt-2 text-zinc-400">{x.org}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 py-24">
          <Heading label="Selected work" title="Projects" note="Full-stack products, collaborative tools and web experiences." />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 120} className={i === 0 ? "md:col-span-2" : ""}>
                <SpotlightCard className="p-8">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-xs tracking-widest text-zinc-500">PROJECT / 0{i + 1}</p>
                    <span className="rounded-full border border-[#8de08f]/30 px-3 py-1 text-xs text-[#8de08f]">● {p.tag}</span>
                  </div>
                  <h3 className="mt-8 text-3xl font-extrabold tracking-tight text-white">{p.title}</h3>
                  <p className="mt-3 max-w-3xl text-zinc-400">{p.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span key={s} className="rounded-full border border-white/10 px-4 py-1.5 text-sm transition hover:border-[#8de08f]/50 hover:text-white">{s}</span>
                    ))}
                  </div>
                  {(p.live || p.github) && (
                    <div className="mt-6 flex gap-5 text-sm font-semibold text-[#8de08f]">
                      {p.live && <a href={p.live} target="_blank">Live ↗</a>}
                      {p.github && <a href={p.github} target="_blank">GitHub ↗</a>}
                    </div>
                  )}
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 py-24">
          <Heading label="Toolbox" title="Skills" note="Technologies and tools I work with." />
          <div className="grid gap-6 md:grid-cols-3 xl:grid-cols-5">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={i * 90}>
                <SpotlightCard className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">{g.group}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span key={s} className="rounded-full border border-white/10 px-4 py-1.5 text-sm transition hover:scale-105 hover:border-[#8de08f]/60 hover:text-[#8de08f]">{s}</span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 py-24">
          <Heading label="Contact" title="Let&apos;s connect" note="Open to web development internships." />
          <Reveal>
            <SpotlightCard className="p-10">
              <h3 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">Have an opportunity?</h3>
              <p className="mt-3 text-zinc-400">Get in touch about web development internships.</p>
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <Magnetic>
                  <a href={GMAIL} target="_blank" className={solid}>✉ Send me an email</a>
                </Magnetic>
                <Magnetic>
                  <a href={`mailto:${EMAIL}`} className={pill}>Open mail app</a>
                </Magnetic>
                <Magnetic>
                  <button onClick={copyEmail} className={pill}>{copied ? "Copied ✓" : "Copy email"}</button>
                </Magnetic>
                {LEETCODE && (
                  <Magnetic>
                    <a href={LEETCODE} target="_blank" className={pill}>LeetCode ↗</a>
                  </Magnetic>
                )}
              </div>
            </SpotlightCard>
          </Reveal>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-8 text-center text-sm text-zinc-500">
        Saksham Yadav · Full-Stack Web Developer
      </footer>

      <a
        href="#home"
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#8de08f]/40 bg-[#050d0a]/80 text-[#8de08f] backdrop-blur transition duration-300 hover:bg-[#8de08f] hover:text-black ${showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        ↑
      </a>
    </div>
  );
}