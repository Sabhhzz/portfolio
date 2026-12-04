import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn, initials } from "@/lib/utils";

export function Cover({ project, className }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${project.title} cover`}
        className={cn("flex aspect-[16/10] w-full items-center justify-center bg-gradient-to-br from-emerald-900 via-zinc-900 to-zinc-800", className)}
      >
        <span className="font-heading text-4xl font-semibold text-primary/80">{initials(project.title)}</span>
      </div>
    );
  }
  return (
    <img
      src={project.image}
      alt={`Screenshot of ${project.title}`}
      width={1280}
      height={800}
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn("aspect-[16/10] w-full object-cover", className)}
    />
  );
}

export default function ProjectCard({ project, className }) {
  const available = project.status === "available";
  return (
    <Card
      className={cn(
        "group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_30px_-8px_hsl(var(--primary)/0.5)]",
        className
      )}
    >
      <div className="overflow-hidden border-b border-border">
        <Cover project={project} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
        <span className="mt-2 w-fit rounded-full bg-primary/10 px-2.5 py-0.5 text-xs text-primary">{project.role}</span>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
        <p className="mt-3 line-clamp-3 text-sm text-muted-foreground">{project.summary}</p>
        {project.note && <p className="mt-2 text-xs text-muted-foreground/70">{project.note}</p>}
        <div className="mt-auto pt-5">
          {available ? (
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex h-9 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-all hover:gap-3 hover:brightness-110"
            >
              More info <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            <span aria-disabled="true" className="inline-flex h-9 cursor-not-allowed items-center rounded-full border border-border px-4 text-sm text-muted-foreground">
              Coming Soon
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
