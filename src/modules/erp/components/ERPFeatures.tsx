import type { ComponentType } from "react";
import { Workflow } from "lucide-react";
import { erpFeatureGroups, erpWorkflows } from "@/data/siteData";
import { motion, type Variants } from "framer-motion";
import { useMotionMode } from "@/hooks/useMotionMode";
import { SectionLabel } from "@/components/shared/SectionLabel";

// ---- Desktop (lg+) only: the original 3D card flip + pill stagger ---------
// const cardContainerVariants: Variants = {
//   hidden: {},
//   visible: {
//     transition: { staggerChildren: 0.18, delayChildren: 0.1 },
//   },
// };

const cardItemVariants: Variants = {
  hidden: {
    opacity: 0,
    rotateX: -35,
    y: -30,
  },
  visible: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const pillContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.35 },
  },
};

const pillVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.7,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
};

// Feature groups + workflows, shown together in the same card style.
// Workflows have no icon in the data, so they get the lucide `Workflow` icon
// (swap it for another icon, or add an `icon` to erpWorkflows, if you prefer).
type Item = {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  text: string;
  tags: readonly string[];
};

const items: Item[] = [
  ...erpFeatureGroups.map(({ icon, title, text, features }) => ({
    icon,
    title,
    text,
    tags: features,
  })),
  ...erpWorkflows.map(({ title, text, tags }) => ({
    icon: Workflow,
    title,
    text,
    tags,
  })),
];

const pillClass =
  "rounded-full border border-[hsl(var(--primary)/.14)] bg-white/65 px-3 py-1.5 text-xs font-semibold text-[hsl(var(--primary))]";

export function ERPFeatures() {
  const mode = useMotionMode();
  const isFull = mode === "full";

  // Desktop: parent-driven stagger. Mobile: no parent animation, each card
  // reveals on its own as it enters the screen.
  // const containerMotion = isFull
  //   ? {
  //       variants: cardContainerVariants,
  //       initial: "hidden",
  //       whileInView: "visible",
  //       viewport: { once: true, margin: "-100px" },
  //     }
  //   : {};

  const cardMotion = isFull
  ? {
      variants: cardItemVariants,
      initial: "hidden",
      whileInView: "visible",
      viewport: { once: true, amount: 0.1 },
      style: { transformOrigin: "top center" },
    }
  : {
      initial: { opacity: 0, y: mode === "lite" ? 16 : 0 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.1 },
      transition: { duration: 0.4, ease: "easeOut" as const },
    };

  return (
    <section className="bg-[#eaf5f6] py-20 md:py-24">
      {/* perspective only on desktop: it promotes 3D layers, which hurts touch scrolling */}
      <div
        className="container-tajin"
        style={isFull ? { perspective: 1200 } : undefined}
      >
        <SectionLabel>BUILT FOR THE WORK THAT MATTERS</SectionLabel>
        <motion.div
          className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-[hsl(var(--primary)/.14)] bg-[hsl(var(--primary)/.14)] md:grid-cols-2"
        >
          {items.map(({ icon: Icon, title, text, tags }, index) => (
            <motion.article
              key={`${title}-${index}`}
              {...cardMotion}
              className="bg-[#eaf5f6] p-6 md:p-7"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[hsl(var(--primary)/.08)] text-[hsl(var(--accent))]">
                  <Icon className="h-7 w-7" strokeWidth={1.7} />
                </span>
                {/* <span className="rounded-full border border-[hsl(var(--accent)/.3)] px-2.5 py-1 font-mono-brand text-[11px] font-medium tracking-[.14em] text-[hsl(var(--accent))]">{number}</span> */}
              </div>
              <h3 className="mt-8 font-display text-[1.65rem] font-bold leading-tight text-[hsl(var(--primary))]">{title}</h3>
              <p className="mt-3 max-w-lg text-base leading-7 text-[hsl(var(--muted-foreground))]">{text}</p>

              {isFull ? (
                <motion.div
                  className="mt-5 flex flex-wrap gap-2"
                  variants={pillContainerVariants}
                >
                  {tags.map((tag) => (
                    <motion.span
                      key={tag}
                      variants={pillVariants}
                      className={pillClass}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </motion.div>
              ) : (
                // mobile/tablet: ~20 pills are plain static elements that
                // simply arrive with their card (no per-pill animation)
                <div className="mt-5 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span key={tag} className={pillClass}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}