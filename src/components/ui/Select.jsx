import React from 'react';

const Select = React.forwardRef(({
  label,
  options = [],
  error,
  icon: Icon,
  id,
  className = '',
  helperText,
  required = false,
  placeholder = 'Select an option',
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

      {/* Select wrapper */}
      <div className="relative w-full">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-secondary-400">
            {Icon}
          </div>
        )}
        <select
          ref={ref}
          id={id}
          required={required}
          className={`
            w-full rounded-xl border text-sm transition-all duration-200 bg-white appearance-none
            ${Icon ? 'pl-10' : 'pl-4'} pr-10 py-2.5
            ${error 
              ? 'border-danger focus:border-danger focus:ring-2 focus:ring-danger/20' 
              : 'border-secondary-200 hover:border-secondary-300 focus:border-primary focus:ring-2 focus:ring-primary/10'
            }
            text-secondary-900 focus:outline-none disabled:opacity-50 disabled:bg-secondary-50
            ${className}
          `}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        
        {/* Custom Chevron Arrow */}
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-secondary-400">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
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

Select.displayName = 'Select';

export default Select;
