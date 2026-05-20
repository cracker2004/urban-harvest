import React from 'react';
import { NavLink } from 'react-router-dom';
import { HiOutlineViewGrid, HiOutlineCube, HiOutlineLogout, HiOutlineX } from 'react-icons/hi';
import { useDispatch } from 'react-redux';
import { logout } from '../../redux/slices/authSlice';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: <HiOutlineViewGrid /> },
  { path: '/products', label: 'Products', icon: <HiOutlineCube /> },
];

const Sidebar = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={onClose} />
      )}

      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-brand-600 text-white z-50
        flex flex-col transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:z-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center text-lg font-bold">
              UH
            </div>
            <span className="text-lg font-bold tracking-tight">Urban Harvest</span>
          </div>
          <button onClick={onClose} className="lg:hidden text-white/70 hover:text-white">
            <HiOutlineX size={22} />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                ${isActive
                  ? 'bg-white/15 text-white shadow-sm'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <span className="text-xl">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="px-3 pb-5">
          <button
            onClick={() => dispatch(logout())}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200 w-full"
          >
            <HiOutlineLogout className="text-xl" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
