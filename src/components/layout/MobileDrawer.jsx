import React, { useEffect } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import Sidebar from './Sidebar';

const MobileDrawer = ({ isOpen, onClose }) => {
  // Lock background scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Dimmed overlay backdrop */}
      <div
        className="fixed inset-0 bg-secondary-900/40 backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
        onClick={onClose}
      />

      {/* Sliding sidebar container */}
      <div className="relative w-64 bg-secondary-900 h-full flex flex-col z-10 animate-fade-in" style={{ animationDuration: '0.2s' }}>
        {/* Close Button Inside Drawer */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-secondary-400 hover:text-white p-1 hover:bg-secondary-800 rounded-lg transition-colors focus:outline-none"
          aria-label="Close menu"
        >
          <IoCloseOutline className="w-6 h-6" />
        </button>

        {/* Render Sidebar and pass onClose to close drawer on nav click */}
        <Sidebar onClose={onClose} />
      </div>
    </div>
  );
};

export default MobileDrawer;
