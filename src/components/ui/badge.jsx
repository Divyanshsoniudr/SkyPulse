import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-white/10 text-white/80 border border-white/10",
        warning: "bg-amber-500/20 text-amber-300 border border-amber-400/30",
        danger: "bg-red-500/20 text-red-300 border border-red-400/30",
        success:
          "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30",
        info: "bg-sky-500/20 text-sky-300 border border-sky-400/30",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

const Badge = React.forwardRef(({ className, variant, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(badgeVariants({ variant }), className)}
    {...props}
  />
));
Badge.displayName = "Badge";

export { Badge, badgeVariants };
