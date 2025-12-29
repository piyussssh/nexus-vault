'use client';

import { useState, useEffect } from 'react';
import { Shield } from 'lucide-react';
import { Button } from './ui/Button';

interface LoginScreenProps {
  onUnlock: () => void;
  masterPin: string;
}

export const LoginScreen = ({ onUnlock, masterPin }: LoginScreenProps) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === masterPin) {
        onUnlock();
      } else {
        setError(true);
        setTimeout(() => {
          setPin('');
          setError(false);
        }, 500);
      }
    }
  }, [pin, masterPin, onUnlock]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === masterPin) onUnlock();
  };

  return (
    <div className="min-h-screen bg-base-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(59, 130, 246, 0.1) 25%, rgba(59, 130, 246, 0.1) 26%, transparent 27%, transparent 74%, rgba(59, 130, 246, 0.1) 75%, rgba(59, 130, 246, 0.1) 76%, transparent 77%, transparent)',
        backgroundSize: '50px 50px'
      }}></div>
      
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10 space-y-4">
          <div className="w-20 h-20 bg-gradient-to-br from-primary via-accent to-secondary mx-auto flex items-center justify-center tech-glow border border-primary/50 mb-8">
            <Shield size={40} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold text-base-content tracking-tight">Vault Secure</h1>
          <p className="text-base-content/60 text-sm">Enter your Master PIN to access</p>
        </div>

        <form onSubmit={handleSubmit} className="card-modern border border-base-300/50 shadow-2xl">
          <div className="card-body p-8 space-y-8">
            <div>
              <div className="flex justify-center gap-2 mb-8 flex-wrap max-w-xs mx-auto">
                {Array.from({ length: Math.max(4, Math.min(10, pin.length || 4)) }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-3 h-3 rounded-sm transition-all duration-300 border ${
                      pin.length > i ? 'bg-primary border-primary scale-125 shadow-lg shadow-primary/30' : 'bg-base-300/50 border-base-300/50'
                    } ${error && i < pin.length ? 'bg-error border-error animate-pulse' : ''}`} 
                  />
                ))}
              </div>
              <input
                type="password"
                value={pin}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, ''); // Only allow digits
                  if (value.length <= 10) setPin(value);
                }}
                className="input input-modern w-full text-center text-3xl tracking-[0.5em] font-mono focus:border-primary"
                placeholder="Enter PIN"
                autoFocus
                maxLength={10}
              />
            </div>
            
            <Button type="submit" className="w-full py-3">
              Unlock Vault
            </Button>
            
            <div className="text-center pt-4 border-t border-base-300/50">
              <p className="text-xs text-base-content/40">
                Default PIN: <span className="font-mono text-base-content/60">{masterPin === '1234' ? '1234' : 'Custom Set'}</span>
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

