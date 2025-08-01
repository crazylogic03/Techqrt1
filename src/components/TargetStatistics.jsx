import React from 'react';

const TargetStatistics = () => {
  const colors = [
    { name: 'Main Card', color: 'bg-orange-400', percentage: 30 },
    { name: 'Orange Card', color: 'bg-pink-400', percentage: 25 },
    { name: 'Purple Card', color: 'bg-purple-600', percentage: 20 },
    { name: 'Green Card', color: 'bg-blue-600', percentage: 25 },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Target Statistics</h3>
      <p className="text-sm text-gray-500 mb-6">Lorem ipsum dolor sit amet, consectetur</p>
      
      {/* Donut Chart */}
      <div className="flex items-center justify-center mb-6">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="8"
            />
            
            {/* Animated segments */}
            {colors.map((segment, index) => {
              const offset = colors.slice(0, index).reduce((acc, s) => acc + s.percentage, 0);
              const circumference = 2 * Math.PI * 40;
              const strokeDasharray = `${(segment.percentage / 100) * circumference} ${circumference}`;
              const strokeDashoffset = -((offset / 100) * circumference);
              
              return (
                <circle
                  key={index}
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke={segment.color.replace('bg-', '#')}
                  strokeWidth="8"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-1000 ease-in-out"
                  transform="rotate(-90 50 50)"
                />
              );
            })}
          </svg>
          
          {/* Center logo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
              <span className="text-gray-600 font-bold text-sm">W</span>
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-3">
        {colors.map((item, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div className={`w-3 h-3 ${item.color} rounded-full`}></div>
            <span className="text-xs text-gray-600">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TargetStatistics;