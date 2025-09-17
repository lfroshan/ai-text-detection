import { cn } from "../../utils/cn";
import type { BadgeProps } from "../../types";

export const Badge = ({
  children,
  variant = "info",
  size = "md",
}: BadgeProps) => {
  const baseClasses = "inline-flex items-center font-medium rounded-full";

  const variantClasses = {
    success: "bg-accent-100 text-accent-800 border border-accent-200",
    warning: "bg-warning-100 text-warning-800 border border-warning-200",
    danger: "bg-danger-100 text-danger-800 border border-danger-200",
    info: "bg-primary-100 text-primary-800 border border-primary-200",
  };

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-sm",
  };

  return (
    <span
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size])}
    >
      {children}
    </span>
  );
};
