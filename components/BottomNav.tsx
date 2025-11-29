import React from 'react';
import { ViewState } from '../types';

interface BottomNavProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate }) => {
  const getIconStyle = (view: ViewState) => {
    const isActive = currentView === view;
    return isActive ? "text-primary" : "text-slate-500 dark:text-slate-400";
  };
  
  const getIconClass = (view: ViewState) => {
     const isActive = currentView === view;
     return isActive ? "material-symbols-outlined fill-1" : "material-symbols-outlined";
  }

  const navItems = [
    { view: ViewState.HOME, icon: 'home', label: 'Home' },
    { view: ViewState.DISCOVER, icon: 'search', label: 'Discover' },
    { view: ViewState.CREATE, icon: 'add_circle', label: 'Create' },
    { view: ViewState.TIPS, icon: 'lightbulb', label: 'Tips' }, 
    { view: ViewState.LOANS, icon: 'credit_score', label: 'Loans' },
    { view: ViewState.PROFILE, icon: 'person', label: 'Profile' },
  ];

  return (
    <div className="sticky bottom-0 z-50 border-t border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark/80 backdrop-blur-sm">
      <div className="grid grid-cols-6 gap-0 px-1 pb-3 pt-2 max-w-md mx-auto">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => onNavigate(item.view)}
            className={`flex flex-col items-center justify-end gap-1 ${getIconStyle(item.view)}`}
          >
            <div className="flex h-7 items-center justify-center">
              <span className={`${getIconClass(item.view)} text-[26px]`}>{item.icon}</span>
            </div>
            <p className={`text-[10px] sm:text-xs leading-none ${currentView === item.view ? 'font-bold' : 'font-medium'}`}>
              {item.label}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};