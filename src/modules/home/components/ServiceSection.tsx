import { ArrowUpRight } from "lucide-react";
// import { SectionLabel } from "../shared/SectionLabel";
import { services } from "@/data/siteData";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RevealLeft, RevealUp } from "@/lib/revealAnimation";
import { useMotionMode } from "@/hooks/useMotionMode";
import { Link } from "react-router";

// ---- Desktop (lg+) only: the original rich reveal -------------------------
const tabContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const tabItemVariants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(100% 0% 0% 0%)",
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function ServiceSection() {
  const mode = useMotionMode();
  const isFull = mode === "full";

  const [activeService, setActiveService] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const hoveredIndexRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveService((current) => (current + 1) % services.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePointerEnter = (index: number) => {
    hoveredIndexRef.current = index;
    setIsPaused(true);
    setActiveService(index);
  };

  const handlePointerLeave = (index: number) => {
    // only resume if we're leaving the tab that's currently tracked as hovered
    // (guards against stale leave events firing after a fast enter on another tab)
    if (hoveredIndexRef.current === index) {
      hoveredIndexRef.current = null;
      setIsPaused(false);
    }
  };

  // Desktop: parent-driven stagger with clip-path + blur + Framer `layout`.
  const containerMotion =
  mode === null
    ? {}
    : isFull
      ? {
          variants: tabContainerVariants,
          initial: "hidden",
          whileInView: "visible",
          viewport: { once: true, margin: "-100px" },
        }
      : {};

const itemMotion =
  mode === null
    ? {}
    : isFull
      ? {
          layout: true as const,
          variants: tabItemVariants,
          transition: {
            layout: {
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1] as const,
            },
          },
        }
      : {
          initial: { opacity: 0, y: mode === "lite" ? 16 : 0 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.1 },
          transition: { duration: 0.4, ease: "easeOut" as const },
        };

  return (
    <section className="bg-[#eaf5f6] py-14 md:py-12">
      <div className="container-tajin">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <RevealLeft>
          <div>
            {/* <SectionLabel>WHAT WE DO</SectionLabel> */}
            <h2 className="font-display mt-5 max-w-xl text-4xl font-extrabold leading-[1.03] tracking-[-.05em] text-[hsl(var(--primary))] md:text-5xl">
            Financial precision meets technical momentum.
            </h2>
          </div>
          </RevealLeft>
          <RevealUp>
          <p className="max-w-xs text-sm leading-6 text-[hsl(var(--muted-foreground))]">
          Connected services spanning core financial foundations, enterprise systems, and product deployment.
          </p>
          </RevealUp>
        </div>
        <motion.div
        key={mode ?? "static"}
          className="mt-14 flex flex-col border-t border-[hsl(var(--primary)/.14)] md:h-[280px] md:flex-row"
          {...containerMotion}
        >
          {services.map(
            ({ id, title, description, icon: Icon }, index) => {
              const isActive = activeService === index;

              return (
                <motion.div
                  key={id}
                  {...itemMotion}
                  className={`overflow-hidden border-b border-[hsl(var(--primary)/.14)] md:min-w-0 md:border-b-0 md:border-r md:last:border-r-0 ${isActive ? "md:flex-[2]" : "md:flex-[1]"} ${
                    // tablets (no Framer layout): let CSS ease the flex change
                    isFull ? "" : "md:transition-[flex-grow] md:duration-500"
                  }`}
                >
                  <Link
                    to={id === "erp" ? "/erp" : "/contact-us"}
                    onPointerEnter={() => handlePointerEnter(index)}
                    onPointerLeave={() => handlePointerLeave(index)}
                    onPointerDown={() => handlePointerEnter(index)}
                    onFocus={() => handlePointerEnter(index)}
                    onBlur={() => handlePointerLeave(index)}
                    className={`focus-ring group flex h-full flex-col overflow-hidden py-7 transition-colors duration-300 ease-out hover:bg-white/45 md:px-5 ${isActive ? "bg-white/35" : ""}`}
                    data-testid={`link-service-${id}`}
                    data-active={isActive}
                    aria-current={isActive ? "true" : undefined}
                  >
                    <div className="flex items-start justify-between">
                      {/* <span className="font-mono-brand text-[11px] text-[hsl(var(--accent))]">
                        {number}
                      </span> */}
                      <Icon
                        className={`h-6 w-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 ${isActive ? "text-[hsl(var(--accent))]" : "text-[hsl(var(--primary)/.55)]"}`}
                        strokeWidth={1.6}
                      />
                    </div>
                    <h3 className="mt-9 font-display text-xl font-bold leading-tight text-[hsl(var(--primary))]">
                      {title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
                      {description}
                    </p>
                    <ArrowUpRight
                      className={`mt-6 h-4 w-4 text-[hsl(var(--accent))] transition-opacity ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
                    />
                  </Link>
                </motion.div>
              );
            },
          )}
        </motion.div>

        <div className="mt-12 flex justify-center md:justify-start">
          <Link
            to="/"
            className="focus-ring group inline-flex items-center gap-2 rounded-full border border-[hsl(var(--primary)/.25)] px-6 py-3 text-sm font-semibold text-[hsl(var(--primary))] transition-colors duration-300 hover:bg-[hsl(var(--primary))] hover:text-white"
            data-testid="link-explore-services"
          >
            Explore Services
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}