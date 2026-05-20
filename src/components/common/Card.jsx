import React from 'react';

const colorMap = {
  primary: 'bg-brand-50 text-brand-500',
  orange: 'bg-orange-50 text-orange-500',
  blue: 'bg-blue-50 text-blue-500',
  red: 'bg-red-50 text-red-500',
};

const Card = ({ title, value, icon, trend, color = 'primary' }) => {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 animate-fade-in">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-gray-500 font-medium">{title}</span>
          <span className="text-2xl font-bold text-gray-900">{value}</span>
          {trend && (
            <span className={`text-xs font-medium ${trend > 0 ? 'text-green-500' : 'text-red-500'}`}>
              {trend > 0 ? '+' : ''}{trend}% from last week
            </span>
          )}
        </div>
        <div className={`w-11 h-11 rounded-lg flex items-center justify-center text-xl ${colorMap[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default Card;
