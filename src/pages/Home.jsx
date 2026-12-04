import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowDown, Github, Linkedin, Mail, FileText } from "lucide-react";
import { site, skills } from "@/data/site";
import { projects } from "@/data/projects";
import { safeUrl } from "@/lib/urls";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";

const bentoSpans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

// Slides its children up into view the first time they are scrolled to.
function Pop({ as: Tag = "div", delay = 0, className, children }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!window.IntersectionObserver) return setShown(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={cn("pop", shown && "pop-in", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

function Hero() {
  const github = safeUrl(site.github);
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 pb-0 pt-32 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-base font-medium text-muted-foreground">
            Hello, I am
          </p>
          <h1 className="mt-2 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Sabharish Mahalingam
          </h1>
          <p className="mt-2 text-base font-medium text-primary">
            Computer Science Undergraduate at SVCE
          </p>
          <p className="mt-6 text-xl text-foreground sm:text-2xl">
            I design and build AI workflows and web apps that solve practical,
            everyday problems.
          </p>
          {site.resumeUrl && (
            <div className="mt-8">
              <Button
                as="a"
                href={site.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
              >
                <FileText size={18} aria-hidden="true" /> Resume
              </Button>
            </div>
          )}
          <div
            className={cn(
              "flex flex-wrap gap-3",
              site.resumeUrl ? "mt-3" : "mt-8",
            )}
          >
            <Button as="a" href="#projects" size="lg" variant="outline">
              View projects <ArrowDown size={18} aria-hidden="true" />
            </Button>
            {github && (
              <Button
                as="a"
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
              >
                <Github size={18} aria-hidden="true" /> GitHub
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [err, setErr] = useState({});
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!v.name.trim()) x.name = "Enter your name.";
    else if (v.name.length > 100)
      x.name = "Name must be 100 characters or fewer.";
    if (!v.email.trim()) x.email = "Enter your email.";
    else if (v.email.length > 254 || !EMAIL_RE.test(v.email))
      x.email = "Enter a valid email address.";
    if (!v.message.trim()) x.message = "Write a message.";
    else if (v.message.length > 2000)
      x.message = "Message must be 2000 characters or fewer.";
    setErr(x);
    if (Object.keys(x).length) return;
    const body = `${v.message}\n\nFrom: ${v.name} (${v.email})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Portfolio message from ${v.name}`)}&body=${encodeURIComponent(body)}`;
  };

  const field = (id, label, el) => (
    <div>
      <Label htmlFor={id}>{label}</Label>
      {el}
      {err[id] && (
        <p id={`${id}-err`} role="alert" className="mt-1 text-xs text-red-400">
          {err[id]}
        </p>
      )}
    </div>
  );
  const aria = (id) => ({
    "aria-invalid": !!err[id],
    "aria-describedby": err[id] ? `${id}-err` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {field(
        "name",
        "Name",
        <Input
          id="name"
          value={v.name}
          onChange={set("name")}
          maxLength={100}
          autoComplete="name"
          {...aria("name")}
        />,
      )}
      {field(
        "email",
        "Email",
        <Input
          id="email"
          type="email"
          value={v.email}
          onChange={set("email")}
          maxLength={254}
          autoComplete="email"
          {...aria("email")}
        />,
      )}
      {field(
        "message",
        "Message",
        <Textarea
          id="message"
          value={v.message}
          onChange={set("message")}
          maxLength={2000}
          {...aria("message")}
        />,
      )}
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit">Write email</Button>
        <span className="text-xs text-muted-foreground">
          This opens your email app.
        </span>
      </div>
    </form>
  );
}

function Contact() {
  const pretty = (url) =>
    url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
  const github = safeUrl(site.github);
  const linkedin = safeUrl(site.linkedin);

  const links = [
    {
      label: "Email",
      Icon: Mail,
      href: `mailto:${site.email}`,
      text: site.email,
    },
    linkedin && {
      label: "LinkedIn",
      Icon: Linkedin,
      href: linkedin,
      text: pretty(linkedin),
      external: true,
    },
    github && {
      label: "GitHub",
      Icon: Github,
      href: github,
      text: pretty(github),
      external: true,
    },
  ].filter(Boolean);

  return (
    <Section id="contact" eyebrow="Contact" title="Get in touch">
      <Pop>
        <Card className="grid gap-10 p-6 sm:p-10 lg:grid-cols-2">
          <ul className="space-y-6">
            {links.map(({ label, Icon, href, text, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="group flex items-center gap-4"
                >
                  <span className="shrink-0 rounded-full border border-border p-3 group-hover:border-primary/60 group-hover:text-primary">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted-foreground">
                      {label}
                    </span>
                    <span className="block break-words text-sm font-medium group-hover:text-primary sm:text-base">
                      {text}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <ContactForm />
        </Card>
      </Pop>
    </Section>
  );
}

export default function Home() {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(
      () =>
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({ behavior: "smooth" }),
      50,
    );
    return () => clearTimeout(t);
  }, [hash, key]);

  return (
    <>
      <Hero />
      <Section id="projects" eyebrow="Projects" title="Things I've built">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {projects.map((p, i) => (
            <Pop
              key={p.slug}
              delay={(i % 3) * 120}
              className={cn("grid lg:col-span-4", bentoSpans[i])}
            >
              <ProjectCard project={p} />
            </Pop>
          ))}
        </div>
      </Section>
      <Section id="skills" eyebrow="Skills" title="What I work with">
        <div className="space-y-8">
          {skills.map((g) => (
            <div key={g.group}>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">
                {g.group}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s, i) => (
                  <Pop as="li" key={s} delay={i * 60}>
                    <Badge className="rounded-full border-border bg-card px-3 py-1 text-sm text-foreground">
                      {s}
                    </Badge>
                  </Pop>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <Section id="about" eyebrow="About" title="A bit about me">
        <Pop>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {site.about}
          </p>
        </Pop>
      </Section>
      <Contact />
    </>
  );
}
