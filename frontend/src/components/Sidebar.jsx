import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Activity, 
  History, 
  Bell, 
  BarChart3, 
  Briefcase, 
  Settings,
  TrendingUp,
  Shield,
  PieChart
} from 'lucide-react';

const navigationItems = [
  {
    name: 'Command Centre',
    path: '/dashboard',
    icon: LayoutDashboard,
    shortName: 'Dashboard'
  },
  {
    name: 'Scenario Engine', 
    path: '/simulator',
    icon: Activity,
    shortName: 'Simulator'
  },
  {
    name: 'Risk Ledger',
    path: '/history', 
    icon: History,
    shortName: 'History'
  },
  {
    name: 'Surveillance',
    path: '/alerts',
    icon: Bell,
    shortName: 'Alerts'
  },
  {
    name: 'Exposure Analysis',
    path: '/analytics',
    icon: BarChart3,
    shortName: 'Analytics'
  },
  {
    name: 'Instrument Registry',
    path: '/stocks',
    icon: Briefcase,
    shortName: 'Stocks'
  },
  {
    name: 'Account Settings',
    path: '/profile',
    icon: Settings,
    shortName: 'Profile'
  }
];

const Sidebar = ({ isOpen, onToggle }) => {
  const location = useLocation();

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed left-0 top-0 h-full bg-base border-r border-border-1 z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
        w-64 flex flex-col
      `}>
        {/* Header */}
        <div className="p-6 border-b border-border-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-navy rounded flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-text-1">RiskLens</h1>
                <p className="text-xs text-text-3">Risk Intelligence</p>
              </div>
            </div>
            <button
              onClick={onToggle}
              className="lg:hidden p-1 rounded text-text-3 hover:text-text-1"
            >
              ×
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  flex items-center gap-3 px-3 py-2 rounded-lg transition-colors
                  ${isActive 
                    ? 'bg-navy text-white' 
                    : 'text-text-2 hover:text-text-1 hover:bg-surface'
                  }
                `}
                onClick={() => {
                  // Close mobile sidebar after navigation
                  if (window.innerWidth < 1024) {
                    onToggle();
                  }
                }}
              >
                <Icon className="w-4 h-4" />
                <div className="flex-1">
                  <div className="text-sm font-medium">{item.name}</div>
                  <div className="text-xs opacity-70">{item.shortName}</div>
                </div>
                {isActive && (
                  <div className="w-1 h-4 bg-gold rounded-full" />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border-1">
          <div className="bg-surface rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-green" />
              <span className="text-xs font-semibold text-text-1">Security Status</span>
            </div>
            <p className="text-xs text-text-2">All systems operational</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
