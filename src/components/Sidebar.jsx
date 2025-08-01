import React from 'react';
import { BarChart3, Users, Activity, DollarSign, MessageCircle, Settings, BookOpen, Home } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: Home, label: 'Dashboard', active: false },
    { icon: BarChart3, label: 'Campaign', active: false, hasArrow: true },
    { icon: Activity, label: 'Analytics', active: true },
    { icon: Users, label: 'Social Network', active: false },
    { icon: DollarSign, label: 'Balance', active: false },
  ];

  const otherItems = [
    { icon: BookOpen, label: 'Guide', hasArrow: true },
    { icon: MessageCircle, label: 'Messages', hasNotification: true },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="w-64 bg-white shadow-lg flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">I</span>
          </div>
          <span className="text-xl font-bold text-gray-900">Inpostly</span>
        </div>
      </div>

      {/* Main Menu */}
      <div className="flex-1 py-6">
        <div className="px-6 mb-4">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Main Menu</h3>
        </div>
        <nav className="space-y-1 px-3">
          {menuItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className={`flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                item.active
                  ? 'bg-orange-100 text-orange-700 border-r-2 border-orange-500'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center space-x-3">
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </div>
              {item.hasArrow && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              )}
            </a>
          ))}
        </nav>

        {/* Others Section */}
        <div className="px-6 mt-8 mb-4">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Others</h3>
        </div>
        <nav className="space-y-1 px-3">
          {otherItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className="flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </div>
              <div className="flex items-center space-x-1">
                {item.hasNotification && (
                  <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                )}
                {item.hasArrow && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </div>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;