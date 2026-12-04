import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-start justify-center px-5 sm:px-8">
      <p className="text-xs font-medium uppercase tracking-widest text-primary">Error 404</p>
      <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">Page not found</h1>
      <p className="mt-3 max-w-md text-muted-foreground">The page you opened doesn't exist or has moved.</p>
      <Button as={Link} to="/" className="mt-8">
        Back to home
      </Button>
    </section>
  );
}
