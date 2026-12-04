import { cn } from "@/lib/utils";

const base = "flex h-full flex-col gap-3 rounded-lg border p-6 text-left";

export default function OptionCard({ icon: Icon, title, description, enabled, href, onClick }) {
  const inner = (
    <>
      <Icon size={28} className={enabled ? "text-primary" : ""} aria-hidden="true" />
      <span className="font-heading text-xl font-semibold">{title}</span>
      <span className="text-sm text-muted-foreground">{description}</span>
      {!enabled && <span className="mt-auto text-xs text-muted-foreground">Not available for this project</span>}
    </>
  );
  if (!enabled) {
    return (
      <div aria-disabled="true" className={cn(base, "cursor-not-allowed border-border bg-card opacity-40 grayscale")}>
        {inner}
      </div>
    );
  }
  const live = cn(base, "w-full border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/60");
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={live}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={live}>
      {inner}
    </button>
  );
}
