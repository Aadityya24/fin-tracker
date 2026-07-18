import React from 'react';
import { IoAlertCircleOutline } from 'react-icons/io5';
import Button from './Button';

const EmptyState = ({
  title = 'No Data Found',
  description = 'There are no records to display at this time.',
  icon: Icon = IoAlertCircleOutline,
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 border border-dashed border-secondary-200 rounded-2xl bg-white/50 ${className}`}>
      {/* Icon Area */}
      <div className="p-4 bg-secondary-50 text-secondary-400 rounded-full mb-4">
        <Icon className="w-10 h-10" />
      </div>

      {/* Text Area */}
      <h3 className="text-lg font-bold text-secondary-900 mb-1">
        {title}
      </h3>
      <p className="text-sm text-secondary-500 max-w-sm mb-6">
        {description}
      </p>

      {/* Action Button */}
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="outline" size="sm">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
