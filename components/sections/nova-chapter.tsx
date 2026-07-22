import { NovaDesktopFrame } from "@/components/brand/nova-desktop-frame";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utilities/cn";
import type { NovaScene } from "@/lib/assets/registry";
import type { ReactNode } from "react";

type NovaChapterProps = {
  id: string;
  title: string;
  description: string;
  scene: NovaScene;
  caption?: string;
  /** Visual on the start side (LTR left) vs end side */
  visualPosition?: "start" | "end";
  band?: boolean;
  children?: ReactNode;
  priority?: boolean;
};

/**
 * Editorial product chapter — copy + dedicated still (no repeated hero shot).
 */
export function NovaChapter({
  id,
  title,
  description,
  scene,
  caption,
  visualPosition = "end",
  band = false,
  children,
  priority = false,
}: NovaChapterProps) {
  const visualFirst = visualPosition === "start";

  return (
    <section
      id={id}
      className={cn(
        "section-chapter scroll-mt-28",
        band ? "bg-[var(--bg-soft)]" : "bg-[var(--bg)]",
      )}
    >
      <div className="mx-auto w-full max-w-[var(--content-wide)] px-[var(--page-gutter)]">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <Reveal
            className={cn(
              "min-w-0",
              visualFirst ? "order-2 lg:order-2" : "order-1 lg:order-1",
            )}
          >
            <SectionHeading title={title} description={description} />
            {children ? <div className="mt-6">{children}</div> : null}
          </Reveal>
          <Reveal
            delay={0.06}
            className={cn(
              "min-w-0",
              visualFirst ? "order-1 lg:order-1" : "order-2 lg:order-2",
            )}
          >
            <NovaDesktopFrame
              scene={scene}
              caption={caption}
              priority={priority}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
