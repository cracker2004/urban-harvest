import React from 'react';

const statusConfig = {
  'available': { label: 'Available', classes: 'bg-green-50 text-green-700 border-green-200' },
  'out-of-stock': { label: 'Out of Stock', classes: 'bg-red-50 text-red-700 border-red-200' },
  'delivered': { label: 'Delivered', classes: 'bg-green-50 text-green-700 border-green-200' },
  'in-transit': { label: 'In Transit', classes: 'bg-amber-50 text-amber-700 border-amber-200' },
  'preparing': { label: 'Preparing', classes: 'bg-blue-50 text-blue-700 border-blue-200' },
  'cancelled': { label: 'Cancelled', classes: 'bg-red-50 text-red-700 border-red-200' },
};

const StatusTag = ({ status }) => {
  const config = statusConfig[status] || { label: status, classes: 'bg-gray-50 text-gray-700 border-gray-200' };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.classes}`}>
      {config.label}
    </span>
  );
};

export default StatusTag;
