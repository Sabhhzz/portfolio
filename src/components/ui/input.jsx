import { forwardRef } from "react";
import { cn } from "@/lib/utils";
export const Input = forwardRef(function Input({ className, ...p }, ref) {
  return (
    <input
      ref={ref}
      className={cn(
        "h-10 w-full rounded-md border border-border bg-background px-3 text-sm placeholder:text-muted-foreground/70 focus-visible:border-primary",
        className
      )}
      {...p}
    />
  );
});
