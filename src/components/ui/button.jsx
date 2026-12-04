import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const variants = {
  default: "bg-primary text-primary-foreground hover:brightness-110",
  outline: "border border-border bg-transparent hover:bg-card hover:border-primary/50",
  ghost: "hover:bg-card",
};
const sizes = { default: "h-10 px-5 text-sm", sm: "h-9 px-4 text-sm", lg: "h-12 px-7 text-base" };

export const Button = forwardRef(function Button(
  { className, variant = "default", size = "default", as: Comp = "button", ...props },
  ref
) {
  return (
    <Comp
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
});
