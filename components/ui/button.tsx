import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[#f7efe6] text-[#171510] hover:bg-[#ff916c] hover:text-[#14100e]",
        outline: "border border-white/15 bg-white/[0.035] text-white hover:border-white/35 hover:bg-white/[0.09]",
        ghost: "text-white/70 hover:bg-white/[0.08] hover:text-white",
        gradient: "bg-gradient-to-r from-[#ff704c] via-[#e95d89] to-[#9270ff] text-white shadow-[0_8px_34px_rgba(230,80,115,.2)] hover:-translate-y-0.5 hover:shadow-[0_12px_42px_rgba(230,80,115,.32)]",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-7 text-sm",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
