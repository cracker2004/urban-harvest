import React from 'react';
import { useSelector } from 'react-redux';
import {
  HiOutlineShoppingBag,
  HiOutlineCurrencyRupee,
  HiOutlineUsers,
  HiOutlineTruck,
} from 'react-icons/hi';
import Card from '../../components/common/Card';
import StatusTag from '../../components/common/StatusTag';

const Dashboard = () => {
  const { stats, orders } = useSelector((state) => state.orders);
  const user = useSelector((state) => state.auth.user);

  const statCards = [
    {
      title: 'Total Orders',
      value: stats.totalOrders.toLocaleString(),
      icon: <HiOutlineShoppingBag />,
      trend: 12.5,
      color: 'primary',
    },
    {
      title: 'Revenue',
      value: `₹${stats.revenue.toLocaleString()}`,
      icon: <HiOutlineCurrencyRupee />,
      trend: 8.2,
      color: 'orange',
    },
    {
      title: 'Active Users',
      value: stats.activeUsers.toLocaleString(),
      icon: <HiOutlineUsers />,
      trend: 5.1,
      color: 'blue',
    },
    {
      title: 'Pending Deliveries',
      value: stats.pendingDeliveries,
      icon: <HiOutlineTruck />,
      trend: -3.4,
      color: 'red',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, {user?.name?.split(' ')[0] || 'Admin'}
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Here's what's happening with your store today.</p>
        </div>
      </div>

      {/* User Profile Card */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-white text-2xl font-bold shadow-md">
          {user?.name?.charAt(0) || 'A'}
        </div>
        <div className="text-center sm:text-left">
          <h3 className="text-lg font-semibold text-gray-900">{user?.name || 'Admin User'}</h3>
          <p className="text-sm text-gray-500">{user?.email || 'admin@urbanharvest.com'}</p>
          <span className="inline-block mt-1.5 px-2.5 py-0.5 bg-brand-50 text-brand-500 text-xs font-medium rounded-full">
            {user?.role || 'Admin'}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <div key={card.title} style={{ animationDelay: `${i * 100}ms` }} className="animate-fade-in">
            <Card {...card} />
          </div>
        ))}
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
          <span className="text-sm text-brand-500 font-medium cursor-pointer hover:underline">View All</span>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Order ID</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Customer</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Items</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Total</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-5 py-3.5 text-sm font-medium text-brand-500">{order.id}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-900">{order.customer}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-500 max-w-[200px] truncate">{order.items}</td>
                  <td className="px-5 py-3.5 text-sm font-medium text-gray-900">₹{order.total}</td>
                  <td className="px-5 py-3.5"><StatusTag status={order.status} /></td>
                  <td className="px-5 py-3.5 text-sm text-gray-500">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-gray-100">
          {orders.map((order) => (
            <div key={order.id} className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-brand-500">{order.id}</span>
                <StatusTag status={order.status} />
              </div>
              <div className="text-sm font-medium text-gray-900">{order.customer}</div>
              <div className="text-xs text-gray-500 truncate">{order.items}</div>
              <div className="flex justify-between text-sm">
                <span className="font-medium text-gray-900">₹{order.total}</span>
                <span className="text-gray-400">{order.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
