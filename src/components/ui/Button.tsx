import React from 'react';
import { LucideIcon } from 'lucide-react';
import { GlassButton } from '../liquid-glass/glass-button';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'glow';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  isLoading?: boolean;
}

const variantStyles = {
  primary: 'bg-cyan-500 text-zinc-950',
  secondary: 'bg-zinc-800 text-white',
  outline: 'bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700',
  ghost: 'text-zinc-600 dark:text-zinc-300',
  danger: 'bg-red-500 text-white',
  glow: 'bg-blue-600 text-white',
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  isLoading = false,
  className = '',
  disabled,
  type = 'button',
  ...props
}) => {
  const clear = variant === 'ghost';
  return (
    <GlassButton
      {...(props as Record<string, unknown>)}
      type={type as 'button' | 'submit' | 'reset'}
      material={clear ? 'clear' : 'tinted'}
      size={size}
      disabled={disabled || isLoading}
      className={`font-bold ${variantStyles[variant]} ${className}`}
      icon={
        isLoading ? (
          <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin shrink-0" />
        ) : Icon ? (
          <Icon className={`${size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} shrink-0`} />
        ) : undefined
      }
      iconPosition={iconPosition === 'left' ? 'start' : 'end'}
    >
      {children}
    </GlassButton>
  );
};
