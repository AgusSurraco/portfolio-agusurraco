"use client";
import { useEffect, useRef, useState } from "react";
import type { DutyScreen } from "@/content/case-studies/duty";

// Video en loop dentro del visor. Con "reducir movimiento" queda la imagen fija hasta que toquen reproducir.
export function LensVideo({ src, screen, className = "" }: { src: string; screen: DutyScreen; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current?.play().catch(() => {});
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <div className={`relative rounded-[20px] border border-white/[0.18] bg-[var(--color-bg-surface-2)] p-1.5 md:rounded-[28px] md:p-3 ${className}`}>
      <video
        ref={ref}
        src={src}
        poster={screen.src}
        aria-label={screen.alt}
        width={1280}
        height={720}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="aspect-[764/480] h-auto w-full rounded-[14px] object-cover md:aspect-[1708/960] md:rounded-[18px]"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pausar animación" : "Reproducir animación"}
        className="group absolute bottom-1 right-1 flex h-12 w-12 items-center justify-center rounded-full outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-light)] md:bottom-4 md:right-4"
      >
        <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[var(--color-bg-base)] group-hover:border-[var(--accent-light)]">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">{playing ? <path d="M3 2h3v10H3zM8 2h3v10H8z" /> : <path d="M3.5 1.5v11l9-5.5z" />}</svg>
        </span>
      </button>
    </div>
  );
}
