import { useRef, useState, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Github, MonitorPlay, PlayCircle } from "lucide-react";
import { projects } from "@/data/projects";
import { safeUrl, toEmbedUrl } from "@/lib/urls";
import { Badge } from "@/components/ui/badge";
import OptionCard from "@/components/OptionCard";
import VideoModal from "@/components/VideoModal";
import NotFound from "@/pages/NotFound";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const close = useCallback(() => setOpen(false), []);

  if (!project) return <NotFound />;

  const back = (
    <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeft size={16} aria-hidden="true" /> Back to projects
    </Link>
  );

  if (project.status !== "available") {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-5 sm:px-8">
        {back}
        <h1 className="mt-8 text-4xl font-semibold">{project.title}</h1>
        <span className="mt-4 rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground">Coming Soon</span>
        <p className="mt-4 text-muted-foreground">This project isn't ready to show yet.</p>
      </section>
    );
  }

  const prototype = safeUrl(project.prototypeUrl);
  const video = safeUrl(project.videoUrl);
  const embed = toEmbedUrl(project.videoUrl);
  const repo = safeUrl(project.repoUrl);

  return (
    <section className="mx-auto max-w-4xl px-5 pb-20 pt-32 sm:px-8">
      {back}
      <h1 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
      <p className="mt-3 text-primary">{project.role}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{project.summary}</p>
      {project.note && <p className="mt-3 text-sm text-muted-foreground/70">{project.note}</p>}
      {repo && (
        <a href={repo} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm hover:text-primary">
          <Github size={16} aria-hidden="true" /> View source on GitHub
        </a>
      )}

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        <OptionCard
          icon={MonitorPlay}
          title="Prototype"
          description="Open the live project in a new tab."
          enabled={!!prototype}
          href={prototype}
        />
        <div ref={triggerRef} className="contents">
          <OptionCard
            icon={PlayCircle}
            title="Demo Video"
            description="Watch a walkthrough of the project."
            enabled={!!video}
            href={video && !embed ? video : undefined}
            onClick={embed ? (e) => { triggerRef.current = e.currentTarget; setOpen(true); } : undefined}
          />
        </div>
      </div>

      {open && embed && (
        <VideoModal title={project.title} embedUrl={embed} openUrl={video} onClose={close} returnFocusRef={triggerRef} />
      )}
    </section>
  );
}
