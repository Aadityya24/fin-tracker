import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  IoGridOutline, 
  IoTrendingUpOutline, 
  IoTrendingDownOutline, 
  IoCalculatorOutline, 
  IoFlagOutline, 
  IoBarChartOutline, 
  IoSettingsOutline, 
  IoPersonOutline,
  IoLogOutOutline
} from 'react-icons/io5';

const Sidebar = ({ onClose }) => {
  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: IoGridOutline },
    { to: '/income', label: 'Income', icon: IoTrendingUpOutline },
    { to: '/expenses', label: 'Expenses', icon: IoTrendingDownOutline },
    { to: '/budget', label: 'Budget', icon: IoCalculatorOutline },
    { to: '/savings', label: 'Savings Goals', icon: IoFlagOutline },
    { to: '/reports', label: 'Reports', icon: IoBarChartOutline },
    { to: '/profile', label: 'Profile', icon: IoPersonOutline },
    { to: '/settings', label: 'Settings', icon: IoSettingsOutline },
  ];

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to sign out?')) {
      localStorage.removeItem('auth_user');
      window.location.href = '/login';
    }
  };

  return (
    <div className="h-full flex flex-col bg-secondary text-white w-[260px]">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-white/[0.06] gap-3">
        <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="w-5 h-5">
            <path d="M7 16l4-4 4 4 6-6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17 10h4V6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <span className="text-base font-extrabold tracking-tight text-white">
            Fin<span className="text-primary-light">Tracker</span>
          </span>
          <p className="text-[9px] text-secondary-400 font-medium -mt-0.5">Personal Finance</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
        <p className="px-4 pb-2 text-[9px] font-bold text-secondary-500 uppercase tracking-[0.15em]">Main Menu</p>
        {navItems.slice(0, 6).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-200
              ${isActive 
                ? 'bg-primary text-white shadow-lg shadow-primary/25' 
                : 'text-secondary-400 hover:text-white hover:bg-white/[0.06]'
              }
            `}
          >
            <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        ))}

        <div className="pt-4 pb-2">
          <p className="px-4 pb-2 text-[9px] font-bold text-secondary-500 uppercase tracking-[0.15em]">Account</p>
        </div>
        {navItems.slice(6).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-200
              ${isActive 
                ? 'bg-primary text-white shadow-lg shadow-primary/25' 
                : 'text-secondary-400 hover:text-white hover:bg-white/[0.06]'
              }
            `}
          >
            <item.icon className="w-[18px] h-[18px] flex-shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-white/[0.06]">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-semibold text-red-400 hover:bg-red-500/10 transition-all duration-200 cursor-pointer"
        >
          <IoLogOutOutline className="w-[18px] h-[18px] flex-shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
