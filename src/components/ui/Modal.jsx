import React, { useEffect } from 'react';
import { IoCloseOutline } from 'react-icons/io5';

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  closeOnOverlay = true,
}) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  const currentSize = sizeClasses[size] || sizeClasses.md;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-secondary/50 backdrop-blur-sm animate-fade-in"
        onClick={() => closeOnOverlay && onClose()}
      />

      {/* Dialog */}
      <div className={`w-full ${currentSize} bg-white rounded-2xl border border-secondary-100/80 shadow-2xl shadow-black/10 relative z-10 overflow-hidden animate-scale-up`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-secondary-100/80 bg-secondary-50/40">
          {title && (
            <h3 className="text-[15px] font-bold text-secondary">
              {title}
            </h3>
          )}
          <button
            type="button"
            onClick={onClose}
            className="text-secondary-400 hover:text-secondary-600 p-1.5 hover:bg-secondary-100 rounded-lg transition-all focus:outline-none cursor-pointer"
            aria-label="Close modal"
          >
            <IoCloseOutline className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 max-h-[75vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
