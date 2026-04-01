import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Menu, Moon, Sun, LogOut, Bell, User } from 'lucide-react';

const Topbar = ({ onSidebarToggle }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <header className="bg-surface border-b border-border-1 px-4 lg:px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Left side */}
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <button
            onClick={onSidebarToggle}
            className="lg:hidden p-2 rounded-lg text-text-2 hover:text-text-1 hover:bg-base transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Page title */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-navy rounded flex items-center justify-center">
              <div className="w-4 h-4 bg-gold rounded-full" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-text-1">RiskLens</h1>
              <p className="text-xs text-text-3">Portfolio Risk Intelligence</p>
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-text-2 hover:text-text-1 hover:bg-base transition-colors"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {/* Notifications */}
          <button
            className="p-2 rounded-lg text-text-2 hover:text-text-1 hover:bg-base transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <div className="absolute top-1 right-1 w-2 h-2 bg-red rounded-full" />
          </button>

          {/* User menu */}
          <div className="flex items-center gap-3 pl-3 border-l border-border-1">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-text-1">{user?.name}</p>
              <p className="text-xs text-text-3">{user?.email}</p>
            </div>
            <div className="w-8 h-8 bg-navy rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <button
              onClick={logout}
              className="p-2 rounded-lg text-text-2 hover:text-red hover:bg-base transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
