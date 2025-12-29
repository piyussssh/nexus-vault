'use client';

import { useState } from 'react';
import { 
  Search, 
  Plus, 
  Menu, 
  CreditCard,
  Shield
} from 'lucide-react';
import { LoginScreen } from '@/components/LoginScreen';
import { Sidebar } from '@/components/Sidebar';
import { PasswordItem } from '@/components/PasswordItem';
import { PasswordGenerator } from '@/components/PasswordGenerator';
import { SettingsView } from '@/components/SettingsView';
import { AddItemModal } from '@/components/AddItemModal';
import { Button } from '@/components/ui/Button';
import { copyTextToClipboard, INITIAL_DATA } from '@/lib/utils';

interface PasswordItem {
  id: number;
  title: string;
  username: string;
  password: string;
  url: string;
  category: string;
  icon: string;
}

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('vault');
  const [items, setItems] = useState<PasswordItem[]>(INITIAL_DATA);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const [masterPin, setMasterPin] = useState('1234');
  const [userProfile, setUserProfile] = useState({
    name: 'Alex Designer',
    email: 'alex.dev@gmail.com',
    plan: 'Pro Plan'
  });

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const copyToClipboard = (text: string) => {
    copyTextToClipboard(text);
    showToast('Password copied to clipboard');
  };

  const handleAddItem = (data: {
    title: string;
    username: string;
    password: string;
    url: string;
    category: string;
  }) => {
    const newItem: PasswordItem = {
      ...data,
      id: Date.now(),
      icon: data.title[0].toUpperCase()
    };
    setItems([newItem, ...items]);
    showToast('New item added to vault');
  };

  const filteredItems = items.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isAuthenticated) {
    return <LoginScreen onUnlock={() => setIsAuthenticated(true)} masterPin={masterPin} />;
  }

  return (
    <div className="h-screen bg-base-100 text-base-content font-sans flex overflow-hidden">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-base-200 text-base-content px-6 py-3 shadow-2xl border border-success/50 flex items-center gap-3 animate-fade-in-down">
          <div className="w-2 h-2 bg-success rounded-full"></div>
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      <Sidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        userProfile={userProfile}
        onSignOut={() => setIsAuthenticated(false)}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Header */}
        <header className="h-20 border-b border-base-300/50 flex items-center justify-between px-6 bg-base-200/50 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileMenuOpen(true)} 
              className="lg:hidden btn btn-ghost btn-sm btn-square"
            >
              <Menu size={20} />
            </button>
            
            {/* Logo - Mobile/Header View */}
            <div className="flex items-center gap-2 lg:hidden">
              <div className="w-8 h-8 bg-gradient-to-tr from-primary to-accent flex items-center justify-center border border-primary/30">
                <Shield size={18} className="text-white" />
              </div>
            </div>

            <h2 className="text-xl font-bold text-base-content capitalize hidden sm:block ml-2">{activeTab}</h2>
          </div>

          <div className="flex items-center gap-4 flex-1 justify-end max-w-2xl">
            {activeTab === 'vault' && (
              <div className="relative w-full max-w-md hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50" size={18} />
                <input 
                  type="text" 
                  placeholder="Search vault..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input input-modern w-full pl-10 pr-4 text-sm"
                />
              </div>
            )}
            <Button onClick={() => setIsModalOpen(true)} className="whitespace-nowrap">
              <Plus size={18} /> <span className="hidden sm:inline">New Item</span>
            </Button>

            {/* Profile Avatar - Click to Settings */}
            <button 
              onClick={() => setActiveTab('settings')}
              className="w-10 h-10 ml-2 bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white font-semibold border border-secondary/30 hover:border-primary/50 transition-all"
              title="Go to Profile"
            >
              {userProfile.name[0]}
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {activeTab === 'vault' && (
            <>
              <div className="sm:hidden mb-6">
                <div className="relative w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search vault..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input input-modern w-full pl-10 pr-4"
                  />
                </div>
              </div>

              {filteredItems.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-base-200 flex items-center justify-center mx-auto mb-4 text-base-content/30 border border-base-300/50">
                    <Search size={32} />
                  </div>
                  <h3 className="text-lg font-medium text-base-content/70 mb-2">No items found</h3>
                  <p className="text-base-content/50 text-sm">Try searching for something else or add a new item.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filteredItems.map(item => (
                    <PasswordItem key={item.id} item={item} onCopy={copyToClipboard} />
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'generator' && <PasswordGenerator />}
          
          {activeTab === 'settings' && (
            <SettingsView 
              masterPin={masterPin} 
              onUpdatePin={setMasterPin} 
              userProfile={userProfile} 
              showToast={showToast}
            />
          )}

          {activeTab === 'cards' && (
            <div className="flex flex-col items-center justify-center h-full text-base-content/50">
              <div className="w-16 h-16 border border-dashed border-base-300/50 flex items-center justify-center mb-4">
                <CreditCard size={24} />
              </div>
              <p className="text-sm">Cards section is under development.</p>
            </div>
          )}
        </div>
      </main>

      <AddItemModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddItem} 
      />
    </div>
  );
}

