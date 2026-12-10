import { cva, type VariantProps } from "class-variance-authority";

/**
 * Styles de bouton (convention shadcn/ui).
 * S'appliquent indifféremment à <button>, <a> ou <Link> via `className`.
 */
export const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 font-display text-[0.95rem] font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-[1.15em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-brand-600 text-white shadow-soft hover:bg-brand-700 hover:shadow-lift",
        care: "bg-care-600 text-white shadow-soft hover:bg-care-700 hover:shadow-lift",
        outline: "border border-brand-200 bg-white text-navy-900 hover:border-brand-500 hover:text-brand-700",
        ghostLight: "border border-white/25 bg-white/5 text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/10",
        light: "bg-white text-navy-900 shadow-soft hover:bg-brand-50",
      },
      size: {
        default: "",
        sm: "min-h-10 px-4 text-sm",
        lg: "min-h-14 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
