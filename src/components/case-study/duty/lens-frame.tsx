"use client";
import Image from "next/image";
import { useRef } from "react";
import type { DutyScreen } from "@/content/case-studies/duty";

type Props = { screen: DutyScreen; sizes: string; priority?: boolean; className?: string };

// Marco del visor. En celular recorta los márgenes vacíos de la pantalla y permite ampliarla, girada.
export function LensFrame({ screen, sizes, priority = false, className = "" }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const isForm = screen.src.includes("planilla");

  return (
    <div className={`relative rounded-[20px] border border-white/[0.18] bg-[var(--color-bg-surface-2)] p-1.5 md:rounded-[28px] md:p-3 ${className}`}>
      <Image
        src={screen.src}
        alt={screen.alt}
        width={1708}
        height={960}
        priority={priority}
        sizes={sizes}
        className={`h-auto w-full rounded-[14px] md:rounded-[18px] ${isForm ? "" : "max-md:aspect-[764/480] max-md:object-cover"}`}
      />

      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label="Ampliar pantalla"
        className={`absolute inset-0 flex items-end rounded-[inherit] p-3 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-light)] md:hidden ${isForm ? "justify-center" : "justify-end"}`}
      >
        <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[var(--color-bg-base)]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2H14v4.5M14 2 9 7M6.5 14H2V9.5M2 14l5-5" /></svg>
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label="Pantalla ampliada"
        onClick={() => dialog.current?.close()}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-[var(--color-bg-base)] p-0 text-[var(--color-text-primary)] backdrop:bg-black md:hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={screen.src}
          alt={screen.alt}
          loading="lazy"
          className="absolute left-1/2 top-[calc(50%-32px)] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90 rounded-[14px] landscape:top-1/2 landscape:rotate-0"
          style={{ width: "min(calc((100vmax - 104px)), calc((100vmin - 24px) * 1.779))" }}
        />
        <button
          type="button"
          autoFocus
          className="absolute bottom-5 left-1/2 min-h-[48px] -translate-x-1/2 border-2 border-white bg-[var(--color-bg-base)] px-8 text-base font-medium outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-light)] landscape:bottom-auto landscape:left-auto landscape:right-3 landscape:top-3 landscape:translate-x-0"
        >
          Cerrar
        </button>
      </dialog>
    </div>
  );
}
