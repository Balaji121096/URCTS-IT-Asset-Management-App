import React from 'react';
import { LucideIcon, ArrowUpRight } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  color: 'blue' | 'teal' | 'amber' | 'rose' | 'purple';
  onClick?: () => void;
  clickableHint?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
  onClick,
  clickableHint = 'Click to view list'
}) => {
  const colorMap = {
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-950/40 border-blue-100 dark:border-blue-900',
      iconBg: 'bg-blue-600 text-white shadow-blue-500/30',
      valColor: 'text-blue-950 dark:text-blue-100',
      accent: 'text-blue-600 dark:text-blue-400'
    },
    teal: {
      bg: 'bg-teal-50 dark:bg-teal-950/40 border-teal-100 dark:border-teal-900',
      iconBg: 'bg-teal-600 text-white shadow-teal-500/30',
      valColor: 'text-teal-950 dark:text-teal-100',
      accent: 'text-teal-600 dark:text-teal-400'
    },
    amber: {
      bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900',
      iconBg: 'bg-amber-600 text-white shadow-amber-500/30',
      valColor: 'text-amber-950 dark:text-amber-100',
      accent: 'text-amber-600 dark:text-amber-400'
    },
    rose: {
      bg: 'bg-rose-50 dark:bg-rose-950/40 border-rose-100 dark:border-rose-900',
      iconBg: 'bg-rose-600 text-white shadow-rose-500/30',
      valColor: 'text-rose-950 dark:text-rose-100',
      accent: 'text-rose-600 dark:text-rose-400'
    },
    purple: {
      bg: 'bg-purple-50 dark:bg-purple-950/40 border-purple-100 dark:border-purple-900',
      iconBg: 'bg-purple-600 text-white shadow-purple-500/30',
      valColor: 'text-purple-950 dark:text-purple-100',
      accent: 'text-purple-600 dark:text-purple-400'
    }
  };

  const currentTheme = colorMap[color];

  return (
    <div
      onClick={onClick}
      className={`relative p-5 rounded-2xl border transition-all duration-200 ${currentTheme.bg} ${
        onClick ? 'cursor-pointer hover:shadow-lg hover:-translate-y-0.5 group' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
            {title}
          </p>
          <p className={`text-3xl font-extrabold mt-2 ${currentTheme.valColor}`}>
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
              {subtitle}
            </p>
          )}
        </div>

        <div className={`p-3 rounded-xl shadow-md ${currentTheme.iconBg}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>

      {onClick && (
        <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold">
          <span className={`${currentTheme.accent} flex items-center space-x-1 group-hover:underline`}>
            <span>{clickableHint}</span>
          </span>
          <ArrowUpRight className={`w-4 h-4 ${currentTheme.accent} transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5`} />
        </div>
      )}
    </div>
  );
};
