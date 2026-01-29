import { type ButtonHTMLAttributes, forwardRef } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /**
     * Button style variation
     * @default "primary"
     */
    variant?: "primary" | "secondary" | "danger"

    /**
     * Button size
     * @default "md"
     */
    size?: "sm" | "md" | "lg"

    /** 
     * Loading status
     * @default false
     */
    isLoading?: boolean;
}

/**
 * 
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {
        const isDisabled = isLoading || disabled;

        const baseClasses = "font-medium rounded-full transition-colors disabled:cursor-not-allowed border-1 hover:cursor-pointer border-emerald-600 hover:bg-emerald-400 bg-emerald-200";

        const variantClasses = {
            primary: "btn-variant-primary",
            secondary: "btn-variant-secondary",
            danger: "btn-variant-danger",
        };

        const sizeClasses = {
            sm: "px-3 py-1.5 text-sm",
            md: "px-4 py-2 text-base",
            lg: "px-6 py-3 text-lg",
        };

        return (
            <button
                ref={ref}
                className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]}`}
                disabled={isDisabled}
                {...props}
            >
                {isLoading ? "Loading..." : children}
            </button>
        )
    }
);