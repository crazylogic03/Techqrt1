import React from 'react';

const Insight = () => {
  const stats = [
    { value: '63,876', label: 'Property Sold', color: 'bg-orange-500' },
    { value: '$97,125', label: 'Income', color: 'bg-pink-500' },
    { value: '$872,335', label: 'Expense', color: 'bg-blue-600' },
    { value: '21,224', label: 'Property Rented', color: 'bg-purple-600' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Insight</h3>
      
      <div className="grid grid-cols-2 gap-8">
        <div>
          <p className="text-sm text-gray-600 mb-4">
            Lorem ipsum dolor sit amet, consectetur
          </p>
          <p className="text-sm text-gray-600 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
            do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
          </p>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`w-4 h-4 ${stat.color} rounded-full mx-auto mb-2`}></div>
                <div className="text-lg font-bold text-gray-900">{stat.value}</div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex items-center justify-center">
          {/* Wavy line chart */}
          <svg width="200" height="100" viewBox="0 0 200 100">
            <path
              d="M 0,50 Q 25,30 50,40 T 100,35 T 150,45 T 200,40"
              stroke="#F97316"
              strokeWidth="3"
              fill="none"
              className="drop-shadow-sm"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Insight;