import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen w-screen bg-secondary flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-[-20%] left-[-15%] w-[600px] h-[600px] rounded-full bg-primary/15 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-15%] w-[500px] h-[500px] rounded-full bg-primary-light/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute top-[40%] right-[20%] w-[200px] h-[200px] rounded-full bg-success/5 blur-[80px] pointer-events-none"></div>

      {/* Main Auth Container */}
      <div className="w-full max-w-[420px] relative z-10">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-8 animate-fade-in">
          <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/30 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="w-7 h-7">
              <path d="M7 16l4-4 4 4 6-6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M17 10h4V6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-white">
            Fin<span className="text-primary-light">Tracker</span>
          </span>
          <p className="text-secondary-400 text-sm font-medium mt-1">
            Manage your personal finances seamlessly
          </p>
        </div>

        {/* Auth page content Card */}
        <div className="bg-white rounded-2xl shadow-2xl shadow-black/20 border border-white/10 p-8 w-full animate-scale-up">
          <Outlet />
        </div>

        {/* Footer */}
        <p className="text-center text-[10px] text-secondary-500 mt-6">
          © 2026 FinTracker. Built for personal use.
        </p>
      </div>
    </div>
  );
};

export default AuthLayout;
