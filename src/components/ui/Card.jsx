import React from 'react';

const Card = React.forwardRef(({
  children,
  className = '',
  onClick,
  variant = 'default',
  hoverable = false,
  ...props
}, ref) => {
  const baseClasses = 'rounded-2xl border transition-all duration-300';

  const variantClasses = {
    default: 'bg-white border-secondary-100/80 shadow-sm shadow-secondary-200/30',
    glass: 'glass-card',
    flat: 'bg-secondary-50 border-secondary-100/60',
  };

  const interactiveClasses = (onClick || hoverable)
    ? 'cursor-pointer hover:shadow-lg hover:shadow-secondary-200/40 hover:-translate-y-0.5'
    : '';

  const currentVariant = variantClasses[variant] || variantClasses.default;

  return (
    <div
      ref={ref}
      onClick={onClick}
      className={`${baseClasses} ${currentVariant} ${interactiveClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export default Card;
