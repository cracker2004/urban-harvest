import React from 'react';

const Input = ({ label, type = 'text', value, onChange, placeholder, icon, error }) => {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
      <div className={`flex items-center gap-2 bg-gray-50 border rounded-lg px-3.5 py-2.5 transition-all duration-200 focus-within:ring-2 focus-within:ring-brand-500/20 focus-within:border-brand-500 ${error ? 'border-red-400 bg-red-50/30' : 'border-gray-200'}`}>
        {icon && <span className="text-gray-400 text-lg">{icon}</span>}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm text-gray-900 placeholder-gray-400 outline-none"
        />
      </div>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};

export default Input;
