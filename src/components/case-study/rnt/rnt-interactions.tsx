"use client";
import { useEffect } from "react";

const PAUSE = "M9 5v14M15 5v14";
const PLAY = "M8 5l11 7-11 7z";
const PROTOTYPE_HASH = "#prototipo";
const PROTOTYPE_SRC = "/prototipos/inspecciones-rnt.html#caso";

const ROLE_CAPTIONS = [
  "Empresario: sigue sus trámites y administra sus empresas y personas jurídicas.",
  "Usuario RNT: toma tareas de la bandeja compartida.",
  "Inspector: usa la misma bandeja de tareas y ve su inspección en curso.",
];

/** Diálogo de la visita: [segundo del video, quién (a inspectora, p encargado, c carga en la app, f foto), texto]. */
const SCENE: [number, "a" | "p" | "c" | "f", string?][] = [
  [0, "a", "¿Cuántas mesas y sillas tienen?"], [1.6, "p", "15 mesas y 60 sillas."], [3, "c"],
  [5.37, "a", "¿Qué servicios ofrecen?"], [6.9, "p", "Todos, menos desayuno."], [8.3, "c"],
  [12.25, "a", "¿Tienen extintores?"], [13.6, "p", "Sí, cuatro. Ahí está uno."], [15.2, "c"],
  [17.73, "a", "¿Puedo tomar una foto?"], [18.9, "p", "Claro, adelante."], [20.4, "f"],
  [22.41, "a", "Listo. Solo falta su firma."], [24, "p", "¿Tan rápido?"], [25.2, "c"],
];
const SCENE_STEPS = [0, 5.37, 12.25, 17.73, 22.41];

/** Descarga el video entero antes de mostrarlo, para poder saltar a cualquier paso. */
function makeLoader(video: HTMLVideoElement, urls: string[]) {
  const src = video.dataset.src ?? "";
  let pending: Promise<void> | undefined;
  return () =>
    (pending ??= fetch(src)
      .then((r) => { if (!r.ok) throw new Error("video"); return r.blob(); })
      .then((blob) => { const url = URL.createObjectURL(blob); urls.push(url); video.src = url; })
      .catch(() => { video.src = src; }));
}

function seek(video: HTMLVideoElement, time: number, done: () => void, signal: AbortSignal) {
  const go = () => { video.currentTime = time; done(); };
  if (video.readyState) go();
  else video.addEventListener("loadedmetadata", go, { once: true, signal });
}

function observeVisible(el: Element, threshold: number, onChange: (visible: boolean) => void) {
  const io = new IntersectionObserver((entries) => onChange(entries[entries.length - 1].isIntersecting), { threshold });
  io.observe(el);
  return io;
}

/** Videos, pasos, bandeja por rol y prototipo del caso. Todo respeta "reducir movimiento" y se puede pausar. */
export function RntInteractions() {
  useEffect(() => {
    const root = document.getElementById("caso-rnt");
    const dialog = document.getElementById("pd") as HTMLDialogElement | null;
    const main = document.getElementById("vid") as HTMLVideoElement | null;
    const mainButton = document.getElementById("pp");
    if (!root || !dialog || !main || !mainButton) return;

    const abort = new AbortController();
    const { signal } = abort;
    const observers: { disconnect: () => void }[] = [];
    const urls: string[] = [];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const behavior = (): ScrollBehavior => (reduced.matches ? "auto" : "smooth");

    // Video principal
    const steps = [...root.querySelectorAll<HTMLButtonElement>("#cap button")];
    const loadMain = makeLoader(main, urls);
    let wants = !reduced.matches;
    let visible = false;
    const canPlay = () => visible && wants && !dialog.open;
    const syncMain = () => {
      if (canPlay()) loadMain().then(() => { if (canPlay()) main.play().catch(() => {}); });
      else main.pause();
    };
    const paintButton = () => { mainButton.textContent = wants ? "Pausar" : "Reproducir"; };
    const paintSteps = () => {
      const current = steps.findLastIndex((s) => Number(s.dataset.t) <= main.currentTime + 0.05);
      steps.forEach((s, i) => (i === current ? s.setAttribute("aria-current", "step") : s.removeAttribute("aria-current")));
    };
    main.addEventListener("timeupdate", paintSteps, { signal });
    main.addEventListener("seeked", paintSteps, { signal });
    mainButton.addEventListener("click", () => { wants = !wants; paintButton(); syncMain(); }, { signal });
    steps.forEach((s) => s.addEventListener("click", () => {
      loadMain().then(() => {
        if (signal.aborted) return;
        seek(main, Number(s.dataset.t), paintSteps, signal);
        wants = true; paintButton(); syncMain();
        if (!visible) main.scrollIntoView({ block: "center", behavior: behavior() });
      });
    }, { signal }));
    const near = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { loadMain(); near.disconnect(); } }, { rootMargin: "900px" });
    near.observe(main);
    observers.push(near, observeVisible(main, 0.35, (v) => { visible = v; syncMain(); }));

    // Animaciones cortas: corren solo cuando están a la vista
    root.querySelectorAll<HTMLElement>(".clip").forEach((clip) => {
      const video = clip.querySelector("video");
      const button = clip.querySelector<HTMLButtonElement>(".pz");
      const icon = button?.querySelector("path");
      if (!video || !button || !icon) return;
      const items = [...(clip.parentElement?.querySelectorAll<HTMLLIElement>(".fp li") ?? [])];
      const buttons = items.map((li) => li.querySelector("button"));
      const times = buttons.map((b) => Number(b?.dataset.t));
      let on = !reduced.matches;
      let seen = false;
      const loadAll = makeLoader(video, urls);
      const load = () => {
        if (items.length) return loadAll();
        if (!video.src) video.src = video.dataset.src ?? "";
        return Promise.resolve();
      };
      const paint = () => { button.setAttribute("aria-label", on ? "Pausar animación" : "Reproducir animación"); icon.setAttribute("d", on ? PAUSE : PLAY); };
      const sync = () => { if (on && seen) load().then(() => { if (on && seen) video.play().catch(() => {}); }); else video.pause(); };
      const mark = () => {
        const current = times.findLastIndex((t) => t <= video.currentTime + 0.05);
        items.forEach((li, i) => {
          li.className = i < current ? "ya" : i === current ? "on" : "";
          if (i === current) buttons[i]?.setAttribute("aria-current", "step");
          else buttons[i]?.removeAttribute("aria-current");
        });
      };
      if (items.length) {
        video.addEventListener("timeupdate", mark, { signal });
        video.addEventListener("seeked", mark, { signal });
        mark();
        buttons.forEach((b, i) => b?.addEventListener("click", () => {
          load().then(() => {
            if (signal.aborted) return;
            seek(video, times[i], mark, signal);
            on = true; paint(); sync();
            if (!seen) video.scrollIntoView({ block: "center", behavior: behavior() });
          });
        }, { signal }));
      }
      button.addEventListener("click", () => { on = !on; paint(); sync(); }, { signal });
      observers.push(observeVisible(video, 0.4, (v) => { seen = v; sync(); }));
      paint();
    });

    // Escena de la visita: el diálogo sigue el tiempo del video
    const scene = document.getElementById("escena");
    const sceneVideo = scene?.parentElement?.querySelector("video");
    if (scene && sceneVideo) {
      const [question, answer] = scene.querySelectorAll<HTMLElement>(".gl");
      const paint = () => {
        const t = sceneVideo.currentTime + 0.05;
        const step = SCENE_STEPS.findLastIndex((x) => x <= t);
        scene.dataset.b = String(step);
        scene.dataset.h = sceneVideo.paused ? "" : SCENE.findLast((x) => x[0] <= t)?.[1] ?? "";
        for (const [bubble, who] of [[question, "a"], [answer, "p"]] as const) {
          const line = SCENE.findLast((x) => x[0] <= t && x[0] >= SCENE_STEPS[step] && x[1] === who);
          if (line?.[2]) bubble.textContent = line[2];
          bubble.classList.toggle("si", Boolean(line));
        }
      };
      const setPaused = (paused: boolean) => { scene.classList.toggle("pa", paused); paint(); };
      sceneVideo.addEventListener("timeupdate", paint, { signal });
      sceneVideo.addEventListener("seeked", paint, { signal });
      sceneVideo.addEventListener("play", () => setPaused(false), { signal });
      sceneVideo.addEventListener("pause", () => setPaused(true), { signal });
      setPaused(true);
    }

    // Bandeja web: cambia de rol sola hasta que alguien elige uno
    let timer: number | undefined;
    const inbox = document.getElementById("rol");
    const caption = document.getElementById("rolt");
    const screen = inbox?.querySelector<HTMLElement>(".sc");
    const toggle = inbox?.querySelector<HTMLButtonElement>(".pz");
    const toggleIcon = toggle?.querySelector("path");
    if (inbox && caption && screen && toggle && toggleIcon) {
      const tabs = [...inbox.querySelectorAll<HTMLButtonElement>(".rt button")];
      let on = !reduced.matches;
      let seen = false;
      let role = 0;
      const show = (next: number) => {
        role = next;
        inbox.dataset.r = String(next);
        tabs.forEach((b, i) => b.setAttribute("aria-pressed", String(i === next)));
        caption.textContent = ROLE_CAPTIONS[next];
      };
      const sync = () => {
        window.clearInterval(timer);
        if (on && seen) timer = window.setInterval(() => show((role + 1) % tabs.length), 3800);
        toggle.setAttribute("aria-label", on ? "Pausar animación" : "Reproducir animación");
        toggleIcon.setAttribute("d", on ? PAUSE : PLAY);
      };
      tabs.forEach((b, i) => b.addEventListener("click", () => { on = false; show(i); sync(); }, { signal }));
      toggle.addEventListener("click", () => { on = !on; sync(); }, { signal });
      const resize = new ResizeObserver(() => inbox.style.setProperty("--k", String(Math.max(screen.clientWidth / 960, 0.62))));
      resize.observe(screen);
      observers.push(resize, observeVisible(screen, 0.4, (v) => { seen = v; sync(); }));
      sync();
    }

    // Prototipo a pantalla completa, dentro del caso
    const route = () => {
      if (window.location.hash === PROTOTYPE_HASH) {
        if (!dialog.firstChild) {
          const frame = document.createElement("iframe");
          frame.src = PROTOTYPE_SRC;
          frame.title = "Prototipo de la app de inspecciones";
          dialog.append(frame);
        }
        if (!dialog.open) dialog.showModal();
        document.documentElement.style.overflow = "hidden";
      } else if (dialog.open) dialog.close();
      syncMain();
    };
    dialog.addEventListener("close", () => {
      document.documentElement.style.overflow = "";
      if (window.location.hash === PROTOTYPE_HASH) window.location.hash = "demo";
      syncMain();
    }, { signal });
    window.addEventListener("hashchange", route, { signal });
    window.addEventListener("message", (e) => {
      const frame = dialog.querySelector("iframe");
      if (frame && e.source === frame.contentWindow && e.data === "volver-al-caso") window.location.hash = "demo";
    }, { signal });

    paintButton();
    paintSteps();
    route();

    return () => {
      abort.abort();
      window.clearInterval(timer);
      observers.forEach((o) => o.disconnect());
      urls.forEach((url) => URL.revokeObjectURL(url));
      document.documentElement.style.overflow = "";
    };
  }, []);

  return <dialog id="pd" aria-label="Prototipo de la app" />;
}
