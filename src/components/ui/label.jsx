import { cn } from "@/lib/utils";
export const Label = ({ className, ...p }) => (
  <label className={cn("mb-1.5 block text-sm font-medium", className)} {...p} />
);
