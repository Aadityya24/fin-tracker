import React from 'react';

const Input = React.forwardRef(({
  label,
  error,
  icon: Icon,
  id,
  type = 'text',
  className = '',
  helperText,
  required = false,
  ...props
}, ref) => {
  return (
    <div className="w-full flex flex-col items-start gap-1">
      {/* Label */}
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-secondary-700 flex items-center gap-1">
          {label}
          {required && <span className="text-danger">*</span>}
        </label>
      )}

      {/* Input wrapper */}
      <div className="relative w-full">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-secondary-400">
            {Icon}
          </div>
        )}
        <input
          ref={ref}
          id={id}
          type={type}
          required={required}
          className={`
            w-full rounded-xl border text-sm transition-all duration-200 bg-white
            ${Icon ? 'pl-10' : 'pl-4'} pr-4 py-2.5
            ${error 
              ? 'border-danger focus:border-danger focus:ring-2 focus:ring-danger/20' 
              : 'border-secondary-200 hover:border-secondary-300 focus:border-primary focus:ring-2 focus:ring-primary/10'
            }
            placeholder:text-secondary-400 text-secondary-900 focus:outline-none disabled:opacity-50 disabled:bg-secondary-50
            ${className}
          `}
          {...props}
        />
      </div>

      {/* Error Message */}
      {error && (
        <p className="text-xs font-medium text-danger animate-fade-in">
          {error}
        </p>
      )}

      {/* Helper Text */}
      {!error && helperText && (
        <p className="text-xs text-secondary-400">
          {helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
