'use client';

import { InputHTMLAttributes, ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: LucideIcon;
}

export const Input = ({ label, icon: Icon, className = '', ...props }: InputProps) => (
  <div className="form-control w-full">
    {label && (
      <label className="label">
        <span className="label-text text-xs font-semibold uppercase tracking-wider">{label}</span>
      </label>
    )}
    <div className="relative">
      {Icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50">
          <Icon size={18} />
        </div>
      )}
      <input 
        className={`input input-modern w-full ${Icon ? 'pl-10' : ''} ${className}`}
        {...props} 
      />
    </div>
  </div>
);

