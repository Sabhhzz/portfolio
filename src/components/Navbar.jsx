import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { site } from "@/data/site";

const items = ["projects", "skills", "about", "contact"];
const linkClass = "text-sm capitalize text-muted-foreground hover:text-primary";

function savedDark() {
  try {
    return localStorage.getItem("theme") === "dark";
  } catch {
    return false;
  }
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(savedDark);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage unavailable: the choice lasts for this visit only.
    }
  }, [dark]);

  const close = () => setOpen(false);
  const links = items.map((id) => (
    <Link key={id} to={`/#${id}`} onClick={close} className={linkClass}>
      {id}
    </Link>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          to="/"
          onClick={() => {
            close();
            window.scrollTo({ top: 0 });
          }}
          className="font-heading font-semibold"
        >
          {site.name}
        </Link>
        <div className="flex items-center gap-2">
          <div className="mr-4 hidden items-center gap-8 md:flex">{links}</div>
          <button
            type="button"
            className="p-2 hover:text-primary"
            onClick={() => setDark(!dark)}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            type="button"
            className="p-2 md:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="flex flex-col gap-4 border-t border-border px-5 py-4 md:hidden">
          {links}
        </div>
      )}
    </header>
  );
}
