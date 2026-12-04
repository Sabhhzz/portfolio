import { cn } from "@/lib/utils";
export const Badge = ({ className, ...p }) => (
  <span
    className={cn("inline-flex items-center rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground", className)}
    {...p}
  />
);
