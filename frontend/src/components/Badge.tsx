import React from 'react';
import { cn } from '../lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'purple' | 'green' | 'amber' | 'slate' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'cyan',
  size = 'md',
  className
}) => {
  const sizeStyles = {
    sm: "px-2.5 py-0.5 text-xs font-medium",
    md: "px-3 py-1 text-xs font-semibold"
  };

  const variantStyles = {
    cyan: "bg-sage-tint text-sage-ink border border-sage/30",
    purple: "bg-sage-tint text-sage-ink border border-sage/30",
    green: "bg-sage-tint text-sage-ink border border-sage/30",
    amber: "bg-clay-tint text-clay-ink border border-clay/30",
    slate: "bg-forest/80 text-sand border border-sage/60",
    outline: "bg-transparent text-forest border border-sage hover:border-forest"
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full transition-colors",
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
