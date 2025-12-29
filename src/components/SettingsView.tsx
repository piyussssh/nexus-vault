'use client';

import { useState, useEffect } from 'react';
import { User, Lock, CheckCircle2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

interface SettingsViewProps {
  masterPin: string;
  onUpdatePin: (pin: string) => void;
  userProfile: {
    name: string;
    email: string;
    plan: string;
  };
  showToast: (message: string) => void;
}

export const SettingsView = ({ masterPin, onUpdatePin, userProfile, showToast }: SettingsViewProps) => {
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [showCurrentPin, setShowCurrentPin] = useState(false);
  const [showNewPin, setShowNewPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);
  const [errors, setErrors] = useState<{current?: string; new?: string; confirm?: string}>({});
  
  // Validate new PIN in real-time
  useEffect(() => {
    const newErrors: {new?: string} = {};
    if (newPin && newPin.length < 4) {
      newErrors.new = 'PIN must be at least 4 digits';
    } else if (newPin && newPin.length > 10) {
      newErrors.new = 'PIN must be 10 digits or less';
    } else if (newPin && !/^\d+$/.test(newPin)) {
      newErrors.new = 'PIN must contain only numbers';
    } else if (newPin && newPin === masterPin) {
      newErrors.new = 'New PIN must be different from current PIN';
    }
    setErrors(prev => ({ ...prev, new: newErrors.new }));
  }, [newPin, masterPin]);
  
  // Validate confirm PIN in real-time
  useEffect(() => {
    const newErrors: {confirm?: string} = {};
    if (confirmPin && newPin && confirmPin !== newPin) {
      newErrors.confirm = 'PINs do not match';
    }
    setErrors(prev => ({ ...prev, confirm: newErrors.confirm }));
  }, [confirmPin, newPin]);
  
  const handleUpdatePin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    // Validate current PIN
    if (!currentPin) {
      setErrors({ current: 'Please enter your current PIN' });
      showToast('Please enter your current PIN');
      return;
    }
    
    if (currentPin !== masterPin) {
      setErrors({ current: 'Current PIN is incorrect' });
      showToast('Current PIN is incorrect');
      setCurrentPin('');
      return;
    }
    
    // Validate new PIN
    if (!newPin) {
      setErrors({ new: 'Please enter a new PIN' });
      showToast('Please enter a new PIN');
      return;
    }
    
    if (newPin.length < 4) {
      setErrors({ new: 'New PIN must be at least 4 digits' });
      showToast('New PIN must be at least 4 digits');
      return;
    }
    
    if (newPin.length > 10) {
      setErrors({ new: 'New PIN must be 10 digits or less' });
      showToast('New PIN must be 10 digits or less');
      return;
    }
    
    if (!/^\d+$/.test(newPin)) {
      setErrors({ new: 'PIN must contain only numbers' });
      showToast('PIN must contain only numbers');
      return;
    }
    
    if (newPin === masterPin) {
      setErrors({ new: 'New PIN must be different from current PIN' });
      showToast('New PIN must be different from current PIN');
      setNewPin('');
      setConfirmPin('');
      return;
    }
    
    // Validate confirm PIN
    if (!confirmPin) {
      setErrors({ confirm: 'Please confirm your new PIN' });
      showToast('Please confirm your new PIN');
      return;
    }
    
    if (newPin !== confirmPin) {
      setErrors({ confirm: 'PINs do not match' });
      showToast('New PINs do not match');
      setNewPin('');
      setConfirmPin('');
      return;
    }
    
    // Update the PIN
    setIsUpdating(true);
    onUpdatePin(newPin);
    showToast('Master PIN updated successfully');
    
    // Clear form after a brief delay
    setTimeout(() => {
      setCurrentPin('');
      setNewPin('');
      setConfirmPin('');
      setErrors({});
      setIsUpdating(false);
    }, 1000);
  };
  
  const getPinStrength = (pin: string) => {
    if (pin.length < 4) return { level: 'weak', color: 'text-error' };
    if (pin.length < 6) return { level: 'fair', color: 'text-warning' };
    if (pin.length < 8) return { level: 'good', color: 'text-info' };
    return { level: 'strong', color: 'text-success' };
  };
  
  const pinStrength = newPin ? getPinStrength(newPin) : null;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Profile Card */}
      <div className="card-modern">
        <div className="card-body p-8">
          <h2 className="text-2xl font-bold text-base-content mb-6 flex items-center gap-3 border-b border-base-300/50 pb-4">
            <div className="w-10 h-10 bg-primary/10 flex items-center justify-center border border-primary/30">
              <User size={20} className="text-primary" />
            </div>
            User Profile
          </h2>
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-3xl text-white font-semibold border border-secondary/30 shadow-lg">
              {userProfile.name[0]}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-base-content mb-1">{userProfile.name}</h3>
              <p className="text-sm text-base-content/60 mb-3">{userProfile.email}</p>
              <span className="badge badge-primary badge-md border border-primary/30 px-3 py-1">
                {userProfile.plan}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Security Card */}
      <div className="card-modern">
        <div className="card-body p-8">
          <h2 className="text-2xl font-bold text-base-content mb-6 flex items-center gap-3 border-b border-base-300/50 pb-4">
            <div className="w-10 h-10 bg-primary/10 flex items-center justify-center border border-primary/30">
              <Lock size={20} className="text-primary" />
            </div>
            Security Settings
          </h2>
          <form onSubmit={handleUpdatePin} className="space-y-6">
            {/* Current PIN */}
            <div>
              <label className="label">
                <span className="label-text font-semibold">Current PIN</span>
              </label>
              <div className="relative">
                <input
                  type={showCurrentPin ? "text" : "password"}
                  value={currentPin}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    if (value.length <= 10) setCurrentPin(value);
                    setErrors(prev => ({ ...prev, current: undefined }));
                  }}
                  className={`input input-modern w-full pr-12 ${errors.current ? 'border-error' : ''}`}
                  placeholder="Enter current PIN"
                  maxLength={10}
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPin(!showCurrentPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content transition-colors"
                >
                  {showCurrentPin ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.current && (
                <div className="flex items-center gap-2 mt-2 text-error text-sm">
                  <AlertCircle size={16} />
                  <span>{errors.current}</span>
                </div>
              )}
            </div>

            {/* New PIN */}
            <div>
              <label className="label">
                <span className="label-text font-semibold">New PIN</span>
              </label>
              <div className="relative">
                <input
                  type={showNewPin ? "text" : "password"}
                  value={newPin}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    if (value.length <= 10) setNewPin(value);
                  }}
                  className={`input input-modern w-full pr-12 ${errors.new ? 'border-error' : newPin && !errors.new ? 'border-success' : ''}`}
                  placeholder="New PIN (4-10 digits)"
                  maxLength={10}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPin(!showNewPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content transition-colors"
                >
                  {showNewPin ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {newPin && !errors.new && (
                <div className="flex items-center gap-2 mt-2 text-success text-sm">
                  <CheckCircle2 size={16} />
                  <span>Valid PIN</span>
                </div>
              )}
              {errors.new && (
                <div className="flex items-center gap-2 mt-2 text-error text-sm">
                  <AlertCircle size={16} />
                  <span>{errors.new}</span>
                </div>
              )}
              {pinStrength && (
                <div className="mt-2">
                  <div className="flex items-center gap-2 text-xs text-base-content/60 mb-1">
                    <span>Strength:</span>
                    <span className={pinStrength.color}>{pinStrength.level}</span>
                  </div>
                  <div className="w-full bg-base-300/50 h-1.5">
                    <div 
                      className={`h-full transition-all duration-300 ${
                        pinStrength.level === 'weak' ? 'bg-error w-1/4' :
                        pinStrength.level === 'fair' ? 'bg-warning w-1/2' :
                        pinStrength.level === 'good' ? 'bg-info w-3/4' :
                        'bg-success w-full'
                      }`}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Confirm PIN */}
            <div>
              <label className="label">
                <span className="label-text font-semibold">Confirm New PIN</span>
              </label>
              <div className="relative">
                <input
                  type={showConfirmPin ? "text" : "password"}
                  value={confirmPin}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    if (value.length <= 10) setConfirmPin(value);
                  }}
                  className={`input input-modern w-full pr-12 ${
                    errors.confirm ? 'border-error' : 
                    confirmPin && newPin && confirmPin === newPin ? 'border-success' : ''
                  }`}
                  placeholder="Confirm New PIN"
                  maxLength={10}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPin(!showConfirmPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content transition-colors"
                >
                  {showConfirmPin ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {confirmPin && newPin && confirmPin === newPin && !errors.confirm && (
                <div className="flex items-center gap-2 mt-2 text-success text-sm">
                  <CheckCircle2 size={16} />
                  <span>PINs match</span>
                </div>
              )}
              {errors.confirm && (
                <div className="flex items-center gap-2 mt-2 text-error text-sm">
                  <AlertCircle size={16} />
                  <span>{errors.confirm}</span>
                </div>
              )}
            </div>

            <div className="bg-base-300/30 p-4 border border-base-300/50">
              <div className="text-xs text-base-content/70 space-y-1">
                <p className="font-semibold mb-2">PIN Requirements:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Must be 4-10 digits long</li>
                  <li>Must contain only numbers</li>
                  <li>Must be different from current PIN</li>
                </ul>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full py-3 text-base"
              disabled={isUpdating || !!errors.current || !!errors.new || !!errors.confirm || !currentPin || !newPin || !confirmPin}
            >
              {isUpdating ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Updating PIN...
                </>
              ) : (
                'Update Master PIN'
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

