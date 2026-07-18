import React from 'react';

const Button = React.forwardRef(({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  onClick,
  className = '',
  ...props
}, ref) => {
  
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.97]';
  
  const sizeClasses = {
    sm: 'px-3.5 py-1.5 text-[12px] gap-1.5',
    md: 'px-5 py-2.5 text-[13px] gap-2',
    lg: 'px-6 py-3 text-[14px] gap-2',
  };

  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-primary-dark focus:ring-primary/30 shadow-md shadow-primary/15 hover:shadow-lg hover:shadow-primary/25',
    secondary: 'bg-secondary text-white hover:bg-secondary-light focus:ring-secondary/30 shadow-md shadow-secondary/15',
    success: 'bg-success text-white hover:bg-success-dark focus:ring-success/30 shadow-md shadow-success/15 hover:shadow-lg hover:shadow-success/25',
    danger: 'bg-danger text-white hover:bg-danger-dark focus:ring-danger/30 shadow-md shadow-danger/15',
    warning: 'bg-warning text-white hover:bg-warning-dark focus:ring-warning/30 shadow-md shadow-warning/15',
    outline: 'border border-secondary-200 bg-white text-secondary-700 hover:bg-secondary-50 hover:border-secondary-300 focus:ring-secondary/15',
    ghost: 'bg-transparent text-secondary-600 hover:bg-secondary-50 focus:ring-secondary/10',
  };

  const currentSize = sizeClasses[size] || sizeClasses.md;
  const currentVariant = variantClasses[variant] || variantClasses.primary;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`${baseClasses} ${currentSize} ${currentVariant} ${className}`}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {!isLoading && Icon && iconPosition === 'left' && (
        <span className="inline-flex">{Icon}</span>
      )}
      <span>{children}</span>
      {!isLoading && Icon && iconPosition === 'right' && (
        <span className="inline-flex">{Icon}</span>
      )}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;
