import React from 'react';
import { getStatusBadgeStyle } from '../../utils/helpers';

interface BadgeProps {
  label: string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ label, className = '' }) => {
  const style = getStatusBadgeStyle(label);
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${style} ${className}`}>
      {label}
    </span>
  );
};
