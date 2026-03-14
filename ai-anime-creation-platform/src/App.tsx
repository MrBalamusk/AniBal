import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";

type PageKey =
  | "home"
  | "generator"
  | "characters"
  | "scripts"
  | "voice"
  | "editor"
  | "dashboard"
  | "profile"
  | "subscription";

type GenerationTask = {
  id: number;
  title: string;
  status: "queued" | "processing" | "complete";
  progress: number;
};

const navItems: { key: PageKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "generator", label: "AI Anime Generator" },
  { key: "characters", label: "Character Creator" },
  { key: "scripts", label: "Script Generator" },
  { key: "voice", label: "Voice Generator" },
  { key: "editor", label: "Anime Editor Studio" },
  { key: "dashboard", label: "Project Dashboard" },
  { key: "profile", label: "User Profile" },
  { key: "subscription", label: "Subscription" },
];

const promptTemplates = [
  "Cyberpunk anime battle scene under neon rain",
  "Fantasy sky kingdom with floating temples",
  "Intense samurai duel on a moving train",
  "Space opera intro sequence with epic choir",
];

function ThreePreview() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mountRef.current) {
      return;
    }

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#020617");

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 0, 4);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    mountRef.current.appendChild(renderer.domElement);

    const geometry = new THREE.IcosahedronGeometry(1.35, 1);
    const material = new THREE.MeshStandardMaterial({
      color: "#a78bfa",
      emissive: "#312e81",
      roughness: 0.3,
      metalness: 0.65,
    });
    const orb = new THREE.Mesh(geometry, material);
    scene.add(orb);

    const keyLight = new THREE.DirectionalLight("#ffffff", 1.2);
    keyLight.position.set(2, 3, 3);
    scene.add(keyLight);
    scene.add(new THREE.AmbientLight("#a5b4fc", 0.6));

    let raf = 0;
    const animate = () => {
      orb.rotation.x += 0.005;
      orb.rotation.y += 0.007;
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      if (!mountRef.current) {
        return;
      }

      const nextWidth = mountRef.current.clientWidth;
      const nextHeight = mountRef.current.clientHeight;
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      window.cancelAnimationFrame(raf);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="h-full w-full" />;
}

function PageShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-100">{title}</h2>
        <p className="max-w-3xl text-sm text-slate-400">{subtitle}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">{children}</div>
    </section>
  );
}

export function App() {
  const [activePage, setActivePage] = useState<PageKey>("home");
  const [prompt, setPrompt] = useState(promptTemplates[0]);
  const [tasks, setTasks] = useState<GenerationTask[]>([
    { id: 1, title: "Episode 1 opening scene", status: "processing", progress: 62 },
    { id: 2, title: "Hero character voice pack", status: "queued", progress: 12 },
    { id: 3, title: "Neon city background", status: "complete", progress: 100 },
  ]);

  const [characterForm, setCharacterForm] = useState({
    name: "Akira Sol",
    hairStyle: "Spiky Silver",
    eyeColor: "Violet",
    outfit: "Tech Ronin Armor",
    personality: "Determined strategist",
    powers: "Gravity slash and plasma aura",
  });

  const [scriptIdea, setScriptIdea] = useState("A rebellion of young pilots fights a sentient megacity.");
  const [voiceText, setVoiceText] = useState("I will not let this city erase our memories.");
  const [editorTimeline, setEditorTimeline] = useState([
    "Scene 1: Establishing skyline",
    "Scene 2: Character reveal",
    "Scene 3: Battle transition",
  ]);

  const stats = useMemo(
    () => [
      { label: "Active Projects", value: "18" },
      { label: "Series In Production", value: "6" },
      { label: "Cloud Render Queue", value: "24m" },
      { label: "Community Shares", value: "1.2k" },
    ],
    []
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTasks((current) =>
        current.map((task) => {
          if (task.status === "complete") {
            return task;
          }

          const nextProgress = Math.min(task.progress + Math.random() * 11, 100);
          return {
            ...task,
            progress: nextProgress,
            status: nextProgress >= 100 ? "complete" : "processing",
          };
        })
      );
    }, 1300);

    return () => window.clearInterval(timer);
  }, []);

  const addTask = (title: string) => {
    setTasks((current) => [{ id: Date.now(), title, status: "queued", progress: 5 }, ...current]);
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-200">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(99,102,241,0.22),transparent_35%),radial-gradient(circle_at_80%_15%,rgba(244,114,182,0.2),transparent_30%),radial-gradient(circle_at_50%_90%,rgba(14,165,233,0.2),transparent_40%)]" />

      <div className="relative mx-auto grid min-h-screen max-w-[1500px] lg:grid-cols-[280px_1fr]">
        <aside className="border-r border-slate-800/80 bg-slate-950/70 p-6 backdrop-blur">
          <div className="space-y-2 pb-8">
            <p className="text-xs uppercase tracking-[0.45em] text-indigo-300/80">AniBal Studio</p>
            <h1 className="text-2xl font-semibold text-white">AI Anime Production Suite</h1>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActivePage(item.key)}
                className={`w-full rounded-xl px-4 py-3 text-left text-sm transition ${
                  activePage === item.key
                    ? "bg-indigo-500/20 text-indigo-100 ring-1 ring-indigo-400/40"
                    : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-8 space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Prompt Templates</p>
            {promptTemplates.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setPrompt(item)}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 p-3 text-left text-xs text-slate-400 transition hover:border-indigo-400/50 hover:text-slate-200"
              >
                {item}
              </button>
            ))}
          </div>
        </aside>

        <main className="space-y-8 p-6 lg:p-10">
          <section className="grid gap-6 xl:grid-cols-[1fr_400px]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-5"
            >
              <p className="text-xs uppercase tracking-[0.45em] text-indigo-300/80">Cinematic AI Workflow</p>
              <h2 className="max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-5xl">
                AniBal Studio turns your anime concept into a production-ready film pipeline.
              </h2>
              <p className="max-w-2xl text-sm text-slate-300">
                Generate scripts, scenes, characters, voices, music, subtitles, and final episodes with GPU-backed AI
                systems and a studio-grade editor.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActivePage("generator");
                    addTask("New anime scene from prompt");
                  }}
                  className="rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-400"
                >
                  Generate Anime Scene
                </button>
                <button
                  type="button"
                  onClick={() => setActivePage("editor")}
                  className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm text-slate-200 transition hover:border-slate-500"
                >
                  Open Editor Studio
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="h-[320px] overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70"
            >
              <ThreePreview />
            </motion.div>
          </section>

          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 * index }}
                className="rounded-xl border border-slate-800 bg-slate-900/60 p-4"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{item.label}</p>
                <p className="mt-3 text-2xl font-semibold text-white">{item.value}</p>
              </motion.div>
            ))}
          </section>

          <section className="grid gap-6 xl:grid-cols-[1fr_340px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32 }}
                className="rounded-2xl border border-slate-800 bg-slate-900/55 p-6"
              >
                {activePage === "home" && (
                  <PageShell
                    title="Studio Overview"
                    subtitle="From prompt to final export, orchestrate your anime production lifecycle in one AI-native workspace."
                  >
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <h3 className="text-lg font-medium text-white">Cloud Rendering System</h3>
                      <p className="text-sm text-slate-400">
                        Queue GPU render jobs for scenes and full episodes with live status tracking.
                      </p>
                    </div>
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <h3 className="text-lg font-medium text-white">Community Showcase</h3>
                      <p className="text-sm text-slate-400">
                        Publish finished anime shorts and collect feedback from creators and fans.
                      </p>
                    </div>
                  </PageShell>
                )}

                {activePage === "generator" && (
                  <PageShell
                    title="AI Anime Generator"
                    subtitle="Generate anime scenes and full animation concepts from your creative prompt."
                  >
                    <label className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <span className="text-sm text-slate-300">Scene Prompt</span>
                      <textarea
                        value={prompt}
                        onChange={(event) => setPrompt(event.target.value)}
                        className="h-28 w-full rounded-lg border border-slate-700 bg-slate-900 p-3 text-sm text-slate-100 outline-none ring-indigo-400 transition focus:ring-1"
                      />
                      <button
                        type="button"
                        onClick={() => addTask(`Scene gen: ${prompt.slice(0, 40)}...`)}
                        className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400"
                      >
                        Start Generation
                      </button>
                    </label>
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <h3 className="text-lg font-medium text-white">AI Scene Types</h3>
                      <ul className="space-y-2 text-sm text-slate-400">
                        <li>Battle scenes, emotional cutscenes, and cinematic intros</li>
                        <li>Background generation: cities, forests, fantasy, space</li>
                        <li>Shot-by-shot continuity for episode production</li>
                      </ul>
                    </div>
                  </PageShell>
                )}

                {activePage === "characters" && (
                  <PageShell
                    title="AI Character Creator"
                    subtitle="Craft anime characters with visual traits, personality profile, and powers."
                  >
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      {Object.entries(characterForm).map(([key, value]) => (
                        <label key={key} className="block space-y-1">
                          <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{key}</span>
                          <input
                            value={value}
                            onChange={(event) =>
                              setCharacterForm((current) => ({ ...current, [key]: event.target.value }))
                            }
                            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:ring-1 focus:ring-indigo-400"
                          />
                        </label>
                      ))}
                    </div>
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <h3 className="text-lg font-medium text-white">Preview Profile</h3>
                      <p className="text-sm text-slate-400">
                        {characterForm.name} is a {characterForm.personality} hero with {characterForm.powers}.
                      </p>
                      <button
                        type="button"
                        onClick={() => addTask(`Character art pack: ${characterForm.name}`)}
                        className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400"
                      >
                        Generate Character Pack
                      </button>
                    </div>
                  </PageShell>
                )}

                {activePage === "scripts" && (
                  <PageShell
                    title="AI Script Writer"
                    subtitle="Generate episodes with dialogues, scenes, and arcs for anime films or series."
                  >
                    <label className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <span className="text-sm text-slate-300">Story Idea</span>
                      <textarea
                        value={scriptIdea}
                        onChange={(event) => setScriptIdea(event.target.value)}
                        className="h-28 w-full rounded-lg border border-slate-700 bg-slate-900 p-3 text-sm text-slate-100 outline-none focus:ring-1 focus:ring-indigo-400"
                      />
                      <button
                        type="button"
                        onClick={() => addTask("Episode script generation")}
                        className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400"
                      >
                        Generate Script
                      </button>
                    </label>
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-400">
                      <p>Episode 01: "Echoes of Steel"</p>
                      <p>Scene 03 Dialogue: "If the skyline falls, we rise with it."</p>
                      <p>Cast: Akira Sol, Toma Vex, Unit ZN-4</p>
                    </div>
                  </PageShell>
                )}

                {activePage === "voice" && (
                  <PageShell
                    title="AI Voice Generator"
                    subtitle="Create multilingual character dubbing with emotion and tone controls."
                  >
                    <label className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <span className="text-sm text-slate-300">Dialogue Text</span>
                      <textarea
                        value={voiceText}
                        onChange={(event) => setVoiceText(event.target.value)}
                        className="h-28 w-full rounded-lg border border-slate-700 bg-slate-900 p-3 text-sm text-slate-100 outline-none focus:ring-1 focus:ring-indigo-400"
                      />
                      <div className="grid gap-2 sm:grid-cols-3">
                        <select className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm">
                          <option>Japanese</option>
                          <option>English</option>
                          <option>Spanish</option>
                        </select>
                        <select className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm">
                          <option>Emotion: Intense</option>
                          <option>Emotion: Calm</option>
                          <option>Emotion: Melancholic</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => addTask("Voice generation + subtitle pass")}
                          className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400"
                        >
                          Generate Voice
                        </button>
                      </div>
                    </label>
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-400">
                      <p>AI Dubbing: Auto-translated voice tracks for 12 languages.</p>
                      <p>Subtitle Generator: Synced captions generated from voice timeline.</p>
                    </div>
                  </PageShell>
                )}

                {activePage === "editor" && (
                  <PageShell
                    title="Anime Editor Studio"
                    subtitle="Arrange scenes, edit dialogue, layer music, and assemble final anime videos."
                  >
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <h3 className="text-lg font-medium text-white">Timeline</h3>
                      {editorTimeline.map((item, index) => (
                        <div key={item} className="flex items-center justify-between rounded-lg border border-slate-800 px-3 py-2">
                          <p className="text-sm text-slate-300">{item}</p>
                          <button
                            type="button"
                            onClick={() =>
                              setEditorTimeline((current) =>
                                current.filter((_, currentIndex) => currentIndex !== index)
                              )
                            }
                            className="text-xs text-rose-300"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => setEditorTimeline((current) => [...current, `Scene ${current.length + 1}: New cut`])}
                        className="rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200"
                      >
                        Add Scene
                      </button>
                    </div>
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <h3 className="text-lg font-medium text-white">Export</h3>
                      <p className="text-sm text-slate-400">Create MP4 episodes, trailer cuts, or share links for community review.</p>
                      <button
                        type="button"
                        onClick={() => addTask("Full video composition render")}
                        className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400"
                      >
                        Render Full Anime Video
                      </button>
                    </div>
                  </PageShell>
                )}

                {activePage === "dashboard" && (
                  <PageShell
                    title="Project Dashboard"
                    subtitle="Track saved projects, episode builds, and content library in one place."
                  >
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <h3 className="text-lg font-medium text-white">Anime Library</h3>
                      <p className="text-sm text-slate-400">Neon Requiem, Solar Blade, Astral Drift, Shrine of Echoes</p>
                    </div>
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <h3 className="text-lg font-medium text-white">Series Builder</h3>
                      <p className="text-sm text-slate-400">Manage episode arcs, release schedule, and quality checkpoints.</p>
                    </div>
                  </PageShell>
                )}

                {activePage === "profile" && (
                  <PageShell
                    title="User Profile"
                    subtitle="Manage account access, login sessions, and creator identity for shared productions."
                  >
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <h3 className="text-lg font-medium text-white">Sign Up / Login</h3>
                      <input className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm" placeholder="Email" />
                      <input
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm"
                        placeholder="Password"
                        type="password"
                      />
                      <button className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white">Continue</button>
                    </div>
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <h3 className="text-lg font-medium text-white">Creator Identity</h3>
                      <p className="text-sm text-slate-400">Studio: AniBal Collective, Plan: Director Pro, Storage: 420 GB.</p>
                    </div>
                  </PageShell>
                )}

                {activePage === "subscription" && (
                  <PageShell
                    title="Subscription"
                    subtitle="Scale from indie episodes to studio-level series with cloud rendering and AI credits."
                  >
                    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                      <h3 className="text-lg font-medium text-white">Starter</h3>
                      <p className="text-sm text-slate-400">$19/mo, 120 AI scene credits, 1080p exports.</p>
                    </div>
                    <div className="space-y-3 rounded-xl border border-indigo-400/40 bg-indigo-500/10 p-4">
                      <h3 className="text-lg font-medium text-white">Studio Pro</h3>
                      <p className="text-sm text-slate-300">$99/mo, unlimited scripts, 4K export, priority GPU rendering.</p>
                    </div>
                  </PageShell>
                )}
              </motion.div>
            </AnimatePresence>

            <aside className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/55 p-5">
              <div className="space-y-1">
                <h3 className="text-lg font-medium text-white">AI Generation Queue</h3>
                <p className="text-xs text-slate-400">Real-time progress for all generation tasks.</p>
              </div>

              <div className="space-y-4">
                {tasks.map((task) => (
                  <div key={task.id} className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/90 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="line-clamp-1 text-xs text-slate-300">{task.title}</p>
                      <span
                        className={`rounded px-2 py-1 text-[10px] uppercase tracking-wide ${
                          task.status === "complete"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : task.status === "processing"
                              ? "bg-sky-500/20 text-sky-300"
                              : "bg-amber-500/20 text-amber-300"
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded bg-slate-800">
                      <motion.div
                        className="h-full bg-gradient-to-r from-indigo-500 to-fuchsia-500"
                        initial={false}
                        animate={{ width: `${task.progress}%` }}
                      />
                    </div>
                    <p className="text-right text-[11px] text-slate-500">{Math.round(task.progress)}%</p>
                  </div>
                ))}
              </div>
            </aside>
          </section>
        </main>
      </div>
    </div>
  );
}
