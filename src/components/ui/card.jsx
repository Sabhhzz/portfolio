import { cn } from "@/lib/utils";
export const Card = ({ className, ...p }) => (
  <div className={cn("rounded-lg border border-border bg-card text-foreground", className)} {...p} />
);
export const CardContent = ({ className, ...p }) => <div className={cn("p-5", className)} {...p} />;
