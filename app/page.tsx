const projects = [
  {
    title: "Krishi Darpan",
    tag: "Team Project · Deployed",
    desc: "Mobile-first crop disease detection app. Farmers upload a leaf photo and get an AI diagnosis, weather-based risk and a verified treatment advisory. Low-confidence results go to an agriculture officer for review.",
    stack: ["React", "PostgreSQL", "React Leaflet", "Recharts"],
    live: "", // paste your Krishi Darpan live URL here
    github: "", // paste the repo URL here
  },
  {
    title: "Real-Time Collaborative Code Editor",
    tag: "In progress",
    desc: "Multi-user code editor where changes sync live across clients using Yjs (CRDT) over WebSockets, with Monaco as the editor.",
    stack: ["Yjs", "Monaco", "Socket.io", "Node.js", "MongoDB"],
    live: "",
    github: "",
  },
  {
    title: "E-Commerce Website",
    tag: "In progress",
    desc: "Full-stack e-commerce site with online payment integration and additional shopping features.",
    stack: ["MERN Stack"],
    live: "",
    github: "",
  },
];

const skills = [
  { group: "Web", items: "React.js, JavaScript, HTML5, CSS3, Responsive Design" },
  { group: "Backend", items: "Node.js, Express.js, REST APIs, Socket.io" },
  { group: "Database", items: "MongoDB" },
  { group: "Tools", items: "Git, GitHub, VS Code" },
  { group: "Languages", items: "C++ (DSA), JavaScript" },
];

const link = "underline underline-offset-4 hover:text-sky-400";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-zinc-200">
      {/* Hero */}
      <section>
        <h1 className="text-5xl font-bold text-white">Saksham Yadav</h1>
        <p className="mt-2 text-xl text-sky-400">Full-Stack Web Developer</p>
        <p className="mt-4 leading-relaxed text-zinc-400">
          B.Tech IT student who builds full-stack applications with React,
          Node.js and MongoDB, including a deployed team project and real-time
          features. I enjoy researching unfamiliar problems and learning new
          frameworks quickly.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <a href="/Saksham_Yadav_Resume.pdf" target="_blank" className="rounded bg-sky-500 px-4 py-2 font-semibold text-black hover:bg-sky-400">Resume</a>
          <a href="https://github.com/sakshamyadav1703" target="_blank" className="rounded border border-zinc-600 px-4 py-2 hover:border-sky-400">GitHub</a>
          <a href="https://www.linkedin.com/in/sakshamyadav1703/" target="_blank" className="rounded border border-zinc-600 px-4 py-2 hover:border-sky-400">LinkedIn</a>
        </div>
      </section>

      {/* Experience */}
      <section className="mt-16">
        <h2 className="mb-4 text-2xl font-semibold text-white">Experience</h2>
        <div className="space-y-4">
          <div>
            <p className="font-medium text-white">Web Development Intern · CodeSoft</p>
            <p className="text-sm text-zinc-400">Completed a web development internship building web projects with HTML, CSS and JavaScript.</p>
          </div>
          <div>
            <p className="font-medium text-white">Machine Learning &amp; Data Science Training Program</p>
            <p className="text-sm text-zinc-400">Completed a summer training program on machine learning and data science fundamentals.</p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="mt-16">
        <h2 className="mb-4 text-2xl font-semibold text-white">Projects</h2>
        <div className="space-y-5">
          {projects.map((p) => (
            <div key={p.title} className="rounded-lg border border-zinc-800 p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                <span className="text-xs text-zinc-500">{p.tag}</span>
              </div>
              <p className="mt-2 text-sm text-zinc-400">{p.desc}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="rounded bg-zinc-800 px-2 py-1 text-xs">{s}</span>
                ))}
              </div>
              <div className="mt-3 flex gap-4 text-sm">
                {p.live && <a href={p.live} target="_blank" className={link}>Live</a>}
                {p.github && <a href={p.github} target="_blank" className={link}>GitHub</a>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mt-16">
        <h2 className="mb-4 text-2xl font-semibold text-white">Skills</h2>
        <ul className="space-y-1 text-sm">
          {skills.map((s) => (
            <li key={s.group}>
              <span className="font-medium text-white">{s.group}:</span>{" "}
              <span className="text-zinc-400">{s.items}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section className="mt-16">
        <h2 className="mb-4 text-2xl font-semibold text-white">Contact</h2>
        <p className="text-sm">
          <a href="mailto:sakshamyadav1703@gmail.com" className={link}>sakshamyadav1703@gmail.com</a>
        </p>
      </section>
    </main>
  );
}