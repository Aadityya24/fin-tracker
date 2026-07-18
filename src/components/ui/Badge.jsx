import React from 'react';

const Badge = ({
  children,
  variant = 'primary',
  customBg,
  customText,
  className = '',
}) => {
  // Base classes for the badge pill
  const baseClasses = 'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide border';

  // Variant themes
  const variantClasses = {
    primary: 'bg-primary-50 text-primary border-primary-100',
    secondary: 'bg-secondary-50 text-secondary border-secondary-200',
    success: 'bg-success-50 text-success-600 border-success-100',
    danger: 'bg-danger-50 text-danger border-danger-100',
    warning: 'bg-warning-50 text-warning-600 border-warning-100',
    info: 'bg-blue-50 text-blue-600 border-blue-100',
  };

  const currentVariant = variantClasses[variant] || '';

  // Inline custom styles if 'custom' is selected
  const inlineStyles = variant === 'custom' ? {
    backgroundColor: customBg || '#F1F5F9',
    color: customText || '#475569',
    borderColor: customBg ? `${customBg}33` : '#E2E8F0', // transparent border
  } : {};

  return (
    <span
      className={`${baseClasses} ${currentVariant} ${className}`}
      style={inlineStyles}
    >
      {children}
    </span>
  );
};

export default Badge;
