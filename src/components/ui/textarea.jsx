import { forwardRef } from "react";
import { cn } from "@/lib/utils";
export const Textarea = forwardRef(function Textarea({ className, ...p }, ref) {
  return (
    <textarea
      ref={ref}
      className={cn(
        "min-h-[120px] w-full rounded-md border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground/70 focus-visible:border-primary",
        className
      )}
      {...p}
    />
  );
});
