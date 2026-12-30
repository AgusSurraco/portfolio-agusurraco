"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PosScene } from "@/components/case-study/pos-scene";
import type { CaseStudy } from "@/content/case-studies/postsmart";

type Status = "loading" | "ready" | "failed";
const backdrop = "radial-gradient(circle at var(--glow), color-mix(in srgb, var(--cs-accent-mid) 48%, var(--color-bg-base)), color-mix(in srgb, var(--cs-accent) 14%, var(--color-bg-base)) 45%, var(--color-bg-base) 75%)";

/** Cobro contado en 3D: la persona baja por la página y la terminal avanza por los cuatro pasos. */
export function PosStory({ story }: { story: CaseStudy["solution"]["story"] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState<Status>("loading");
  const last = story.steps.length - 1;

  useEffect(() => {
    const track = trackRef.current, stage = stageRef.current, canvas = canvasRef.current;
    if (!track || !stage || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let scene: PosScene | null = null;
    let disposed = false, started = false, visible = false;
    let frame = 0, current = 0, previous = 0, drawn = -1;

    const target = () => {
      const { top, height } = track.getBoundingClientRect();
      const progress = Math.min(Math.max(-top / (height - stage.offsetHeight), 0), 1);
      return progress * (story.steps.length - 0.02);
    };
    const tick = (now: number) => {
      frame = 0;
      const goal = target();
      setActive(Math.min(Math.floor(goal), last));
      if (!scene) return;
      const dt = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      current += (goal - current) * (1 - Math.exp(-dt * 8));
      if (Math.abs(goal - current) < 0.0015) current = goal;
      if (current !== drawn) { scene.render(current); drawn = current; }
      if (visible && current !== goal) frame = requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame && visible) { previous = performance.now() - 16; frame = requestAnimationFrame(tick); } };
    const resize = () => {
      if (!scene) return;
      const wide = stage.offsetWidth >= 768;
      scene.resize(stage.offsetWidth, stage.offsetHeight, wide ? 0.19 : 0, wide ? 0.035 : 0.13);
      scene.render(current);
    };
    const fail = () => { if (!disposed) setStatus("failed"); };
    const start = async () => {
      started = true;
      try {
        const css = getComputedStyle(track);
        const color = (name: string) => css.getPropertyValue(name).trim();
        const { createPosScene } = await import("@/components/case-study/pos-scene");
        const created = await createPosScene(canvas, { accent: color("--accent"), accentLight: color("--accent-light"), dark: color("--color-bg-base"), compact: window.innerWidth < 768 });
        if (disposed) { created.dispose(); return; }
        scene = created;
        current = target();
        resize();
        setStatus("ready");
      } catch { fail(); }
    };

    // El 3D se descarga recién cuando la persona se acerca a esta parte
    const loader = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) { loader.disconnect(); void start(); }
    }, { rootMargin: "120% 0px" });
    const viewer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
    const sizer = new ResizeObserver(resize);
    const onLost = (event: Event) => { event.preventDefault(); scene = null; fail(); };
    loader.observe(track);
    viewer.observe(track);
    sizer.observe(stage);
    canvas.addEventListener("webglcontextlost", onLost);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      disposed = true;
      loader.disconnect(); viewer.disconnect(); sizer.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(frame);
      scene?.dispose();
    };
  }, [last, story.steps.length]);

  return (
    <section aria-label={story.label} className="relative mt-20 md:mt-[120px]">
      <div ref={trackRef} className="relative h-[480vh] motion-reduce:hidden">
        <div ref={stageRef} className="sticky top-0 h-screen overflow-hidden [--glow:50%_64%] supports-[height:100svh]:h-[100svh] md:[--glow:69%_52%]" style={{ backgroundImage: backdrop }}>
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[var(--color-bg-base)] to-transparent" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--color-bg-base)] to-transparent" />
          {/* El giro mínimo evita que el navegador recorte el 3D al pasar detrás del menú fijo */}
          <canvas ref={canvasRef} aria-hidden="true" style={{ transform: "rotate(0.001deg)" }} className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${status === "ready" ? "opacity-100" : "opacity-0"}`} />
          {status === "failed" && story.steps.map((step, i) => (
            <Image key={step.image} src={step.image} alt="" width={900} height={900} className={`absolute bottom-0 left-1/2 h-auto w-[min(92vw,560px)] -translate-x-1/2 transition-opacity duration-500 md:bottom-auto md:left-auto md:right-[8%] md:top-1/2 md:w-[46vw] md:max-w-[640px] md:-translate-y-1/2 md:translate-x-0 ${i === active ? "opacity-100" : "opacity-0"}`} />
          ))}
          <div className="relative mx-auto h-full w-full max-w-[960px] px-4 pt-[112px] md:flex md:flex-col md:justify-center md:pt-0 lg:px-0">
            <div aria-hidden="true" className="flex gap-2">
              {story.steps.map((step, i) => (
                <span key={step.verb} className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-8 bg-[var(--cs-accent-light)]" : i < active ? "w-2 bg-white/70" : "w-2 bg-white/25"}`} />
              ))}
            </div>
            <ol className="relative mt-4 h-[150px] md:mt-6 md:h-[240px]">
              {story.steps.map((step, i) => (
                <li key={step.verb} className={`absolute inset-x-0 top-0 transition-[opacity,transform] duration-500 ${i === active ? "translate-y-0 opacity-100" : i < active ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0"}`}>
                  <h3 className="font-display text-[clamp(56px,7vw,100px)] font-extrabold leading-none tracking-[-0.04em]">{step.verb}</h3>
                  <p className="mt-3 max-w-[320px] text-[18px] leading-[1.45] text-[var(--color-text-secondary)] md:mt-5 md:text-[21px]">{step.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <ol className="mx-auto hidden w-full max-w-[960px] gap-4 px-4 motion-reduce:grid sm:grid-cols-2 lg:px-0">
        {story.steps.map((step) => (
          <li key={step.verb} className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] [--glow:50%_40%]" style={{ backgroundImage: backdrop }}>
            <Image src={step.image} alt={step.alt} width={900} height={900} sizes="(min-width: 640px) 480px, 100vw" className="h-auto w-full" />
            <div className="p-6 pt-0">
              <h3 className="font-display text-[36px] font-extrabold leading-none tracking-[-1px]">{step.verb}</h3>
              <p className="mt-3 text-[17px] leading-[1.5] text-[var(--color-text-secondary)]">{step.line}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
