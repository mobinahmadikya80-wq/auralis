import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'glow';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold rounded-full backdrop-blur-xl backdrop-saturate-150 border border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_6px_18px_rgba(0,0,0,0.12)] transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 select-none cursor-pointer';

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-xs sm:text-sm gap-2',
    lg: 'px-6 py-3 text-sm sm:text-base gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-cyan-400/50 hover:bg-cyan-400/65 text-zinc-950 shadow-cyan-500/20',
    secondary: 'bg-zinc-800/55 hover:bg-zinc-700/60 text-white',
    outline: 'bg-white/40 dark:bg-white/10 hover:bg-white/60 dark:hover:bg-white/15 text-zinc-800 dark:text-zinc-200',
    ghost: 'bg-white/25 dark:bg-white/5 hover:bg-white/45 dark:hover:bg-white/10 text-zinc-600 dark:text-zinc-300',
    danger: 'bg-red-500/55 hover:bg-red-400/65 text-white shadow-red-500/20',
    glow: 'bg-gradient-to-r from-cyan-400/55 via-blue-500/50 to-indigo-500/50 hover:opacity-95 text-white shadow-cyan-500/25',
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin shrink-0" />
      ) : Icon && iconPosition === 'left' ? (
        <Icon className={`${size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} shrink-0`} />
      ) : null}

      <span>{children}</span>

      {!isLoading && Icon && iconPosition === 'right' && (
        <Icon className={`${size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} shrink-0`} />
      )}
    </button>
  );
};
