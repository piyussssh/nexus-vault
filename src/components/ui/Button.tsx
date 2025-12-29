'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'icon';
  className?: string;
}

export const Button = ({ children, variant = 'primary', className = '', disabled, ...props }: ButtonProps) => {
  const baseStyle = "btn border font-semibold text-sm transition-all duration-200";
  const variants = {
    primary: "btn-primary border-primary/50 hover:border-primary hover:shadow-lg hover:shadow-primary/20",
    secondary: "btn-secondary border-secondary/50 hover:border-secondary",
    danger: "btn-error border-error/50 hover:border-error",
    ghost: "btn-ghost border border-base-300/50 hover:border-primary/50 hover:bg-base-200",
    icon: "btn-ghost border border-base-300/50 hover:border-primary/50"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`} 
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

