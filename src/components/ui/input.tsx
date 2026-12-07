import * as React from "react";

import { cn } from "@/lib/utils";

function Input({
  className,
  type,
  ...props
}: Omit<React.ComponentProps<"input">, "size">) {
  return (
    <input
      type={type}
      autoComplete="off"
      data-slot="input"
      className={cn(
        "dark:bg-input/30 border-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 file:text-foreground placeholder:text-placeholder-foreground h-(--input-height) [--input-height:--spacing(12)] md:[--input-height:--spacing(10)] w-full min-w-0 rounded-md border bg-transparent px-(--input-padding-x) [--input-padding-x:--spacing(3)] md:[--input-padding-x:--spacing(2.5)] py-1 text-[length:var(--input-font-size)] [--input-font-size:var(--text-base)] md:[--input-font-size:var(--text-sm)] shadow-2xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-3 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
