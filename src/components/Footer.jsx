import { site } from "@/data/site";
export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-8 text-sm text-muted-foreground sm:px-8">
        &copy; {new Date().getFullYear()} {site.name}. Built with React, Vite and Tailwind CSS.
      </div>
    </footer>
  );
}
