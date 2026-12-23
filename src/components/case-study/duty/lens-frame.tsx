import Image from "next/image";
import type { DutyScreen } from "@/content/case-studies/duty";

type Props = { screen: DutyScreen; sizes: string; priority?: boolean; className?: string };

// Marco del visor: borde grueso alrededor de la pantalla del lente.
export function LensFrame({ screen, sizes, priority = false, className = "" }: Props) {
  return (
    <div className={`rounded-[22px] border border-white/[0.18] bg-[var(--color-bg-surface-2)] p-2 md:rounded-[28px] md:p-3 ${className}`}>
      <Image
        src={screen.src}
        alt={screen.alt}
        width={1708}
        height={960}
        priority={priority}
        sizes={sizes}
        className="h-auto w-full rounded-[14px] md:rounded-[18px]"
      />
    </div>
  );
}
