import React from 'react';
import { 
  IoCheckmarkCircleOutline, 
  IoAlertCircleOutline, 
  IoWarningOutline, 
  IoInformationCircleOutline,
  IoCloseOutline 
} from 'react-icons/io5';

const Alert = ({
  title,
  message,
  variant = 'info',
  onClose,
  className = '',
}) => {
  // Variant styles and icon mappings
  const variantStyles = {
    success: {
      container: 'bg-success-50 text-success-700 border-success-100',
      icon: <IoCheckmarkCircleOutline className="w-5 h-5 text-success" />
    },
    danger: {
      container: 'bg-danger-50 text-danger border-danger-100',
      icon: <IoAlertCircleOutline className="w-5 h-5 text-danger" />
    },
    warning: {
      container: 'bg-warning-50 text-warning-700 border-warning-100',
      icon: <IoWarningOutline className="w-5 h-5 text-warning" />
    },
    info: {
      container: 'bg-blue-50 text-blue-700 border-blue-100',
      icon: <IoInformationCircleOutline className="w-5 h-5 text-blue-500" />
    }
  };

  const style = variantStyles[variant] || variantStyles.info;

  return (
    <div className={`flex items-start gap-3 p-4 rounded-xl border animate-fade-in ${style.container} ${className}`}>
      {/* Icon */}
      <div className="flex-shrink-0 mt-0.5">
        {style.icon}
      </div>

      {/* Message content */}
      <div className="flex-grow">
        {title && (
          <h4 className="text-sm font-bold mb-0.5 leading-none">
            {title}
          </h4>
        )}
        <div className="text-xs font-medium leading-relaxed">
          {message}
        </div>
      </div>

      {/* Dismiss Button */}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="flex-shrink-0 text-current opacity-70 hover:opacity-100 p-1 hover:bg-black/5 rounded transition-all focus:outline-none"
          aria-label="Dismiss alert"
        >
          <IoCloseOutline className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default Alert;
