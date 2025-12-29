'use client';

import { useState } from 'react';
import { Eye, EyeOff, Copy, Check, Globe } from 'lucide-react';

interface PasswordItemProps {
  item: {
    id: number;
    title: string;
    username: string;
    password: string;
    url: string;
    category: string;
    icon: string;
  };
  onCopy: (password: string) => void;
}

export const PasswordItem = ({ item, onCopy }: PasswordItemProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopy(item.password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="card-modern group">
      <div className="card-body p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-lg font-bold text-primary border border-primary/30">
              {item.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-base-content leading-tight mb-1">{item.title}</h3>
              <span className="text-xs text-base-content/50 font-mono">
                {showPassword ? item.username : '••••••••'}
              </span>
            </div>
          </div>
          <button 
            onClick={() => setShowPassword(!showPassword)}
            className="btn btn-ghost btn-sm btn-square"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div className="bg-base-300/30 p-4 flex items-center justify-between border border-base-300/50 group-hover:border-primary/30 transition-colors">
          <code className="text-sm font-mono text-primary/90 truncate max-w-[200px]">
            {showPassword ? item.password : '••••••••••••'}
          </code>
          <button 
            onClick={handleCopy}
            className="btn btn-ghost btn-sm btn-square"
            title="Copy Password"
          >
            {copied ? <Check size={18} className="text-success" /> : <Copy size={18} />}
          </button>
        </div>
        
        <div className="mt-4 flex justify-between items-center text-xs">
          <span className="badge badge-outline badge-sm border border-base-300/50">
            {item.category}
          </span>
          <a 
            href={`https://${item.url}`} 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-primary flex items-center gap-1.5 text-base-content/60 transition-colors"
          >
            <span className="text-xs">{item.url}</span>
            <Globe size={12} />
          </a>
        </div>
      </div>
    </div>
  );
};

