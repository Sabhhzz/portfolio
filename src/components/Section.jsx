import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function Reveal({ className, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("reveal", className)}>
      {children}
    </div>
  );
}

export default function Section({ id, eyebrow, title, children, className }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={cn("mx-auto max-w-6xl px-5 py-20 sm:px-8", className)}>
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-widest text-primary">{eyebrow}</p>
        <h2 id={id ? `${id}-title` : undefined} className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </Reveal>
    </section>
  );
}
