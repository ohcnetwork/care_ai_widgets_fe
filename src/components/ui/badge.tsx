import { Slot } from "@radix-ui/react-slot";
import { type VariantProps, cva } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center gap-1 rounded-sm border font-medium w-fit whitespace-nowrap shrink-0 overflow-hidden [&>svg]:size-3 [&>svg]:pointer-events-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
  {
    variants: {
      variant: {
        secondary:
          "border-stronger-border/40 bg-muted-background text-accent-foreground dark:border-strong-border",
        neutral:
          "border-stronger-border/40 bg-muted-background text-accent-foreground dark:border-strong-border",
        outline: "border-border bg-transparent text-foreground",
        danger:
          "border-red-700 bg-red-600 text-white dark:border-red-500 dark:bg-red-500",
        primary:
          "border-primary/50 bg-primary-100 text-primary-900 dark:border-primary-400/35 dark:bg-primary-400/15 dark:text-primary-300",
        success:
          "border-green-600/45 bg-green-100 text-green-900 dark:border-green-500/35 dark:bg-green-500/15 dark:text-green-300",
        warning:
          "border-orange-500/45 bg-orange-100 text-orange-900 dark:border-orange-400/35 dark:bg-orange-400/15 dark:text-orange-300",
        info: "border-indigo-500/45 bg-indigo-100 text-indigo-900 dark:border-indigo-400/35 dark:bg-indigo-400/15 dark:text-indigo-300",
        destructive:
          "border-red-500/45 bg-red-100 text-red-900 dark:border-red-400/35 dark:bg-red-400/15 dark:text-red-300",
        amber:
          "border-amber-500/40 bg-amber-100 text-amber-900 dark:border-amber-400/35 dark:bg-amber-400/15 dark:text-amber-300",
        yellow:
          "border-yellow-500/40 bg-yellow-100 text-yellow-900 dark:border-yellow-400/35 dark:bg-yellow-400/15 dark:text-yellow-300",
        orange:
          "border-orange-500/40 bg-orange-100 text-orange-900 dark:border-orange-400/35 dark:bg-orange-400/15 dark:text-orange-300",
        red: "border-red-500/40 bg-red-100 text-red-800 dark:border-red-400/35 dark:bg-red-400/15 dark:text-red-300",
        blue: "border-blue-500/40 bg-blue-100 text-blue-900 dark:border-blue-400/35 dark:bg-blue-400/15 dark:text-blue-300",
      },
      size: {
        xs: "text-[10px] leading-3 px-1.5 py-px [&>svg]:size-2.5",
        sm: "text-xs leading-4 px-2 py-px [&>svg]:size-3",
        md: "text-xs leading-4 px-2 py-0.75 [&>svg]:size-3",
        lg: "text-sm leading-5 px-3 py-0.75 [&>svg]:size-3.5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

function Badge({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";
  return (
    <Comp
      data-slot="badge"
      data-variant={variant ?? "primary"}
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
