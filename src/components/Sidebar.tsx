'use client';

import { 
  Shield, 
  Grid, 
  RefreshCw, 
  CreditCard, 
  Settings, 
  LogOut 
} from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  userProfile: {
    name: string;
    plan: string;
  };
  onSignOut: () => void;
}

interface NavItemProps {
  id: string;
  icon: LucideIcon;
  label: string;
  activeTab: string;
  onClick: () => void;
}

const NavItem = ({ id, icon: Icon, label, activeTab, onClick }: NavItemProps) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 transition-all border-l-2 ${
      activeTab === id 
        ? 'bg-primary/10 text-primary border-primary font-semibold' 
        : 'text-base-content/60 hover:bg-base-200/50 hover:text-base-content border-transparent hover:border-primary/30'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium text-sm">{label}</span>
  </button>
);

export const Sidebar = ({ 
  activeTab, 
  setActiveTab, 
  mobileMenuOpen, 
  setMobileMenuOpen,
  userProfile,
  onSignOut
}: SidebarProps) => {
  return (
    <>
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:relative z-40 w-72 h-screen lg:h-full bg-base-200 border-r border-base-300/50 flex flex-col transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 flex items-center gap-3 border-b border-base-300/50">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent flex items-center justify-center border border-primary/30 tech-glow">
            <Shield size={20} className="text-white" />
          </div>
          <h1 className="text-xl font-bold text-base-content tracking-tight">Vault Secure</h1>
        </div>

        <div className="px-4 py-2 flex-1 space-y-2">
          <div className="text-xs font-bold text-base-content/50 uppercase tracking-wider px-4 mb-2">Menu</div>
          <NavItem 
            id="vault" 
            icon={Grid} 
            label="My Vault" 
            activeTab={activeTab}
            onClick={() => {
              setActiveTab('vault');
              setMobileMenuOpen(false);
            }}
          />
          <NavItem 
            id="generator" 
            icon={RefreshCw} 
            label="Generator" 
            activeTab={activeTab}
            onClick={() => {
              setActiveTab('generator');
              setMobileMenuOpen(false);
            }}
          />
          <NavItem 
            id="cards" 
            icon={CreditCard} 
            label="Payment Cards" 
            activeTab={activeTab}
            onClick={() => {
              setActiveTab('cards');
              setMobileMenuOpen(false);
            }}
          />
          <div className="pt-4">
            <div className="text-xs font-bold text-base-content/50 uppercase tracking-wider px-4 mb-2">System</div>
            <NavItem 
              id="settings" 
              icon={Settings} 
              label="Settings" 
              activeTab={activeTab}
              onClick={() => {
                setActiveTab('settings');
                setMobileMenuOpen(false);
              }}
            />
          </div>
        </div>

        <div className="p-4 border-t border-base-300/50 mt-auto">
          <div className="bg-base-300/30 p-3 flex items-center gap-3 mb-3 border border-base-300/50">
            <div className="w-10 h-10 bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white font-semibold border border-secondary/30">
              {userProfile.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-base-content truncate">{userProfile.name}</p>
              <p className="text-xs text-base-content/50 truncate">{userProfile.plan}</p>
            </div>
          </div>
          <button 
            onClick={onSignOut}
            className="w-full flex items-center justify-center gap-2 text-base-content/60 hover:text-error hover:bg-error/10 py-2.5 border border-base-300/50 hover:border-error/50 transition-all text-sm"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>
    </>
  );
};

