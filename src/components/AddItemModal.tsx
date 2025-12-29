'use client';

import { useState } from 'react';
import { X, RefreshCw } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { generateRandomPassword } from '@/lib/utils';

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: {
    title: string;
    username: string;
    password: string;
    url: string;
    category: string;
  }) => void;
}

export const AddItemModal = ({ isOpen, onClose, onAdd }: AddItemModalProps) => {
  const [formData, setFormData] = useState({ 
    title: '', 
    username: '', 
    password: '', 
    url: '', 
    category: 'General' 
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    setFormData({ title: '', username: '', password: '', url: '', category: 'General' });
    onClose();
  };

  const handleGenerate = () => {
    const newPass = generateRandomPassword();
    setFormData(prev => ({ ...prev, password: newPass }));
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="card-modern w-full max-w-md shadow-2xl border border-primary/30 animate-fade-in-up">
        <div className="card-body p-8">
          <div className="flex justify-between items-center mb-6 border-b border-base-300/50 pb-4">
            <h2 className="text-xl font-bold text-base-content">Add New Item</h2>
            <button onClick={onClose} className="btn btn-ghost btn-sm btn-square">
              <X size={20}/>
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input 
              label="Service Name" 
              placeholder="e.g. Netflix" 
              value={formData.title} 
              onChange={e => setFormData({...formData, title: e.target.value})}
              required
            />
            <Input 
              label="Username / Email" 
              placeholder="email@example.com" 
              value={formData.username} 
              onChange={e => setFormData({...formData, username: e.target.value})}
            />
            <div className="flex gap-2 items-end">
              <div className="flex-1">
                <Input 
                  label="Password" 
                  type="password" 
                  placeholder="••••••••" 
                  value={formData.password} 
                  onChange={e => setFormData({...formData, password: e.target.value})}
                  required
                />
              </div>
              <Button 
                type="button" 
                onClick={handleGenerate} 
                variant="secondary" 
                className="h-[42px] px-3" 
                title="Generate Strong Password"
              >
                <RefreshCw size={18} />
              </Button>
            </div>
            <Input 
              label="Website URL" 
              placeholder="https://example.com" 
              value={formData.url} 
              onChange={e => setFormData({...formData, url: e.target.value})}
            />
            
            <div className="pt-4 flex gap-3 border-t border-base-300/50">
              <Button type="button" variant="ghost" onClick={onClose} className="flex-1">Cancel</Button>
              <Button type="submit" className="flex-1">Save Item</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

