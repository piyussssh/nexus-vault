'use client';

import { useState, useEffect } from 'react';
import { RefreshCw, Copy, Check } from 'lucide-react';
import { Button } from './ui/Button';
import { generateRandomPassword } from '@/lib/utils';

export const PasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    const charset = {
      uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      lowercase: 'abcdefghijklmnopqrstuvwxyz',
      numbers: '0123456789',
      symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-=',
    };
    
    let chars = '';
    if (options.uppercase) chars += charset.uppercase;
    if (options.lowercase) chars += charset.lowercase;
    if (options.numbers) chars += charset.numbers;
    if (options.symbols) chars += charset.symbols;

    let generated = '';
    for (let i = 0; i < length; i++) {
      generated += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(generated);
    setCopied(false);
  };

  useEffect(() => {
    generatePassword();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, options]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const getStrengthColor = () => {
    if (length < 8) return 'bg-error';
    if (length < 12) return 'bg-warning';
    return 'bg-success';
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="card-modern">
        <div className="card-body p-8">
          <div className="flex justify-between items-center mb-8 border-b border-base-300/50 pb-4">
            <h2 className="text-2xl font-bold text-base-content flex items-center gap-3">
              <RefreshCw className="text-primary" size={24} />
              Password Generator
            </h2>
          </div>

          <div className="relative group mb-8">
            <div className="bg-base-300/50 p-6 text-center break-all relative border border-base-300/50 group-hover:border-primary/50 transition-all">
              <span className="text-xl font-mono text-primary/90 tracking-wider">{password || 'Click generate'}</span>
              <div 
                className={`absolute bottom-0 left-0 h-0.5 transition-all duration-500 ${getStrengthColor()}`} 
                style={{ width: `${Math.min(100, (length/20)*100)}%` }} 
              />
            </div>
            <button 
              onClick={handleCopy}
              className="absolute top-3 right-3 btn btn-ghost btn-sm btn-square"
            >
              {copied ? <Check size={18} className="text-success" /> : <Copy size={18} />}
            </button>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between text-sm text-base-content/70">
                <span className="font-medium">Length</span>
                <span className="text-primary font-mono font-semibold">{length}</span>
              </div>
              <input 
                type="range" 
                min="8" 
                max="32" 
                value={length} 
                onChange={(e) => setLength(Number(e.target.value))}
                className="range range-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {Object.keys(options).map((key) => (
                <label 
                  key={key} 
                  className="flex items-center gap-3 p-4 bg-base-300/30 border border-base-300/50 cursor-pointer hover:bg-base-300/50 hover:border-primary/30 transition-all"
                >
                  <input 
                    type="checkbox" 
                    checked={options[key as keyof typeof options]}
                    onChange={() => setOptions(prev => ({ ...prev, [key]: !prev[key as keyof typeof options] }))}
                    className="checkbox checkbox-primary checkbox-sm"
                  />
                  <span className="text-sm text-base-content/80 font-medium capitalize">{key}</span>
                </label>
              ))}
            </div>

            <Button onClick={generatePassword} className="w-full py-3">
              Generate New Password
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

