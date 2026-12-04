import { useEffect, useRef } from "react";
import { X, ExternalLink } from "lucide-react";

export default function VideoModal({ title, embedUrl, openUrl, onClose, returnFocusRef }) {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const returnTarget = returnFocusRef?.current;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll("a[href],button,iframe");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      returnTarget?.focus();
    };
  }, [onClose, returnFocusRef]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${title} demo video`}
        className="w-full max-w-4xl rounded-lg border border-border bg-card p-3"
      >
        <div className="mb-3 flex items-center justify-between gap-3 px-1">
          <p className="truncate font-heading text-sm font-semibold">{title}</p>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close video" className="rounded-full p-2 hover:bg-background">
            <X size={18} />
          </button>
        </div>
        <div className="aspect-video w-full overflow-hidden rounded-md bg-black">
          <iframe
            src={embedUrl}
            title={`${title} demo video`}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="encrypted-media; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
        <a
          href={openUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 px-1 text-sm text-muted-foreground hover:text-foreground"
        >
          Open in new tab <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
