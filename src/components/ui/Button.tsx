import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-bloom-gold/50 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
        {
          "bg-bloom-pink text-white hover:bg-bloom-pink/90 active:scale-[0.98]":
            variant === "primary",
          "bg-bloom-gold text-bloom-charcoal hover:bg-bloom-gold/90 active:scale-[0.98]":
            variant === "secondary",
          "bg-transparent text-bloom-charcoal hover:bg-bloom-pink/5":
            variant === "ghost",
          "border-2 border-bloom-pink text-bloom-charcoal hover:bg-bloom-pink hover:text-bloom-cream":
            variant === "outline",
        },
        {
          "px-4 py-2 text-sm": size === "sm",
          "px-6 py-3 text-base": size === "md",
          "px-8 py-4 text-lg": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
