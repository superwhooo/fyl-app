"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type Props =
  React.InputHTMLAttributes<HTMLInputElement>;

const Input =
  React.forwardRef<
    HTMLInputElement,
    Props
  >(({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          `
            flex
            h-12
            w-full
            rounded-2xl
            border
            border-zinc-800
            bg-black
            px-4
            py-3
            text-sm
            text-white
            outline-none
            transition
            placeholder:text-zinc-500
            focus:border-zinc-700
          `,
          className
        )}
        {...props}
      />
    );
  });

Input.displayName = "Input";

export default Input;