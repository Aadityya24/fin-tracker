import React from 'react';
import Card from '../ui/Card';

const MetricCard = ({
  title,
  value,
  icon: Icon,
  trend,
  variant = 'default',
  className = '',
}) => {
  const variantStyles = {
    primary: { border: 'border-l-4 border-l-primary', iconBg: 'bg-primary-50', iconText: 'text-primary' },
    success: { border: 'border-l-4 border-l-success', iconBg: 'bg-success-50', iconText: 'text-success' },
    danger: { border: 'border-l-4 border-l-danger', iconBg: 'bg-danger-50', iconText: 'text-danger' },
    warning: { border: 'border-l-4 border-l-warning', iconBg: 'bg-warning-50', iconText: 'text-warning' },
    default: { border: 'border-l-4 border-l-secondary-300', iconBg: 'bg-secondary-50', iconText: 'text-secondary-500' },
  };

  const style = variantStyles[variant] || variantStyles.default;

  return (
    <Card className={`p-5 flex items-center justify-between gap-4 ${style.border} ${className}`}>
      <div className="space-y-1.5 min-w-0">
        <span className="text-[10px] font-bold text-secondary-400 uppercase tracking-[0.1em] block">
          {title}
        </span>
        <h3 className="text-xl font-extrabold text-secondary tracking-tight truncate">
          {value}
        </h3>
        {trend && (
          <div className="flex items-center gap-1.5">
            <span className={`text-[11px] font-bold ${trend.isPositive ? 'text-success' : 'text-danger'}`}>
              {trend.isPositive ? '↑' : '↓'} {trend.value}
            </span>
            <span className="text-[9px] text-secondary-400 font-medium">vs last month</span>
          </div>
        )}
      </div>
      {Icon && (
        <div className={`p-3 rounded-xl ${style.iconBg} ${style.iconText} flex items-center justify-center flex-shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
      )}
    </Card>
  );
};

export default MetricCard;
