import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, Shield, TrendingUp, Plus, Home } from 'lucide-react';

const AppShell = ({ children, variant = 'default' }) => {
  const location = useLocation();
  
  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Draws', href: '/draws', icon: Zap },
    { name: 'Insurance', href: '/insurance', icon: Shield },
    { name: 'Staking', href: '/staking', icon: TrendingUp },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="glow-orb w-96 h-96 -top-48 -left-48 opacity-20"></div>
      <div className="glow-orb w-64 h-64 top-1/2 -right-32 opacity-10" style={{ animationDelay: '2s' }}></div>
      <div className="glow-orb w-48 h-48 bottom-0 left-1/3 opacity-15" style={{ animationDelay: '4s' }}></div>
      
      {/* Header */}
      <header className="relative z-10 border-b border-glass-border">
        <div className="glass-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-4">
                <Link to="/" className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-glow">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    FairStake
                  </span>
                </Link>
                
                <nav className="hidden md:flex space-x-1">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                        isActive(item.href)
                          ? 'bg-blue-500/20 text-blue-300 shadow-glow'
                          : 'text-gray-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </Link>
                  ))}
                </nav>
              </div>
              
              <div className="flex items-center space-x-4">
                <Link
                  to="/create-draw"
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-accent to-orange-600 text-white rounded-lg hover:shadow-glow-accent transition-all duration-200"
                >
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Create Draw</span>
                </Link>
                <ConnectButton />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-20 border-t border-glass-border">
        <div className="glass-card">
          <div className="grid grid-cols-4 gap-1 p-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`flex flex-col items-center space-y-1 p-3 rounded-lg transition-all duration-200 ${
                  isActive(item.href)
                    ? 'bg-blue-500/20 text-blue-300'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-xs">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default AppShell;