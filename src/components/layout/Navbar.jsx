import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
  IoMenuOutline, 
  IoSearchOutline, 
  IoNotificationsOutline, 
  IoPersonCircleOutline, 
  IoSettingsOutline, 
  IoLogOutOutline,
  IoAlertCircleOutline
} from 'react-icons/io5';
import { AuthContext } from '../../context/AuthContext';

const Navbar = ({ onOpenMobileMenu }) => {
  const location = useLocation();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  
  // Use real auth state
  const { user, logout } = React.useContext(AuthContext);

  const getPageTitle = () => {
    const path = location.pathname.substring(1);
    if (!path) return 'Dashboard';
    if (path.startsWith('savings')) return 'Savings Goals';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to sign out?')) {
      logout();
      window.location.href = '/login';
    }
  };

  return (
    <header className="h-16 border-b border-secondary-100 bg-white/80 backdrop-blur-lg px-6 flex items-center justify-between sticky top-0 z-40">
      
      {/* Left: Hamburger + Title */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 text-secondary-400 hover:text-secondary-600 hover:bg-secondary-50 rounded-xl transition-all focus:outline-none"
          aria-label="Open mobile navigation"
        >
          <IoMenuOutline className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg font-extrabold text-secondary tracking-tight leading-none">
            {getPageTitle()}
          </h1>
          <p className="text-[10px] text-secondary-400 font-medium hidden sm:block">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Middle: Search (desktop) */}
      <div className="hidden md:flex items-center flex-grow max-w-md mx-6 relative">
        <IoSearchOutline className="absolute left-3.5 w-4 h-4 text-secondary-300 pointer-events-none" />
        <input
          type="text"
          placeholder="Search transactions, budgets..."
          className="w-full bg-secondary-50/80 border border-secondary-100 rounded-xl pl-10 pr-4 py-2 text-[13px] text-secondary-700 placeholder:text-secondary-300 focus:outline-none focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
        />
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1.5 relative">
        <button className="md:hidden p-2 text-secondary-400 hover:text-secondary-600 hover:bg-secondary-50 rounded-xl transition-all">
          <IoSearchOutline className="w-[18px] h-[18px]" />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => { setNotificationsOpen(!notificationsOpen); setProfileDropdownOpen(false); }}
            className={`p-2 rounded-xl text-secondary-400 hover:text-secondary-600 hover:bg-secondary-50 transition-all focus:outline-none relative ${notificationsOpen ? 'bg-secondary-50 text-secondary-600' : ''}`}
            aria-label="View notifications"
          >
            <IoNotificationsOutline className="w-[18px] h-[18px]" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-danger ring-2 ring-white"></span>
          </button>

          {notificationsOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setNotificationsOpen(false)} />
              <div className="absolute right-0 mt-2.5 w-80 bg-white border border-secondary-100 rounded-2xl shadow-2xl shadow-black/8 z-50 overflow-hidden animate-scale-up">
                <div className="flex items-center justify-between px-5 py-3.5 bg-secondary-50/50 border-b border-secondary-100">
                  <h4 className="text-[13px] font-bold text-secondary">Notifications</h4>
                  <button className="text-[11px] text-primary font-bold hover:underline">Mark all read</button>
                </div>
                <div className="divide-y divide-secondary-50">
                  <div className="flex items-start gap-3 px-5 py-3.5 hover:bg-secondary-50/50 transition-all cursor-pointer">
                    <div className="w-8 h-8 bg-warning-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                      <IoAlertCircleOutline className="w-4 h-4 text-warning" />
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-secondary leading-snug">Budget Limit Warning</p>
                      <p className="text-[10px] text-secondary-400 mt-0.5 leading-relaxed">You have spent 85% of your Travel budget.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 px-5 py-3.5 hover:bg-secondary-50/50 transition-all cursor-pointer">
                    <div className="w-8 h-8 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                      <IoAlertCircleOutline className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-secondary leading-snug">Savings Goal Updated</p>
                      <p className="text-[10px] text-secondary-400 mt-0.5 leading-relaxed">Added ₹4,000 to "New Laptop" goal.</p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile Avatar */}
        <div className="relative">
          <button
            type="button"
            onClick={() => { setProfileDropdownOpen(!profileDropdownOpen); setNotificationsOpen(false); }}
            className="flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-secondary-50 transition-all focus:outline-none"
            aria-label="Open profile menu"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-[11px] font-bold shadow-md shadow-primary/20">
              {user?.name ? user.name.split(' ').map(n => n[0]).join('') : 'U'}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-[12px] font-bold text-secondary leading-none">{user?.name?.split(' ')[0]}</p>
              <p className="text-[10px] text-secondary-400 font-medium">Personal</p>
            </div>
          </button>

          {profileDropdownOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setProfileDropdownOpen(false)} />
              <div className="absolute right-0 mt-2.5 w-56 bg-white border border-secondary-100 rounded-2xl shadow-2xl shadow-black/8 z-50 overflow-hidden animate-scale-up">
                <div className="px-4 py-3.5 bg-secondary-50/50 border-b border-secondary-100">
                  <p className="text-[13px] font-bold text-secondary leading-none">{user?.name}</p>
                  <p className="text-[10px] text-secondary-400 mt-1.5 truncate">{user?.email}</p>
                </div>
                <div className="p-1.5">
                  <Link to="/profile" onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12px] font-semibold text-secondary-600 hover:bg-secondary-50 transition-all">
                    <IoPersonCircleOutline className="w-4 h-4 text-secondary-400" />
                    <span>My Profile</span>
                  </Link>
                  <Link to="/settings" onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12px] font-semibold text-secondary-600 hover:bg-secondary-50 transition-all">
                    <IoSettingsOutline className="w-4 h-4 text-secondary-400" />
                    <span>Account Settings</span>
                  </Link>
                  <button type="button" onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12px] font-semibold text-danger hover:bg-danger-50 transition-all text-left cursor-pointer">
                    <IoLogOutOutline className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
