import React from 'react';
import { TrendingUp, Download } from 'lucide-react';

const ClickSummary = ({ activeTab, setActiveTab }) => {
  const tabs = ['Monthly', 'Weekly', 'Daily'];
  
  // Sample data for the area chart
  const chartData = [
    { month: 'Aug', value: 350 },
    { month: 'Sep', value: 280 },
    { month: 'Oct', value: 520 },
    { month: 'Nov', value: 400 },
    { month: 'Dec', value: 300 },
    { month: 'Jan', value: 650 },
    { month: 'Feb', value: 580 },
  ];

  const maxValue = Math.max(...chartData.map(d => d.value));

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Click Summary</h3>
        <div className="flex items-center space-x-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                activeTab === tab
                  ? 'bg-orange-100 text-orange-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8">
          <div className="mb-4">
            <div className="flex items-center space-x-3">
              <h2 className="text-3xl font-bold text-gray-900">867,123k</h2>
              <div className="flex items-center space-x-1 text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-medium">+5% from last month</span>
              </div>
            </div>
          </div>

          {/* Area Chart */}
          <div className="relative h-64 mb-4">
            <svg className="w-full h-full" viewBox="0 0 600 200">
              <defs>
                <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FB923C" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#FB923C" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              
              {/* Create path for area chart */}
              <path
                d={`M 0,${200 - (chartData[0].value / maxValue) * 150} ${chartData.map((d, i) => 
                  `L ${(i * 600) / (chartData.length - 1)},${200 - (d.value / maxValue) * 150}`
                ).join(' ')} L 600,200 L 0,200 Z`}
                fill="url(#areaGradient)"
                stroke="#FB923C"
                strokeWidth="2"
              />
              
              {/* Data points */}
              {chartData.map((d, i) => (
                <circle
                  key={i}
                  cx={(i * 600) / (chartData.length - 1)}
                  cy={200 - (d.value / maxValue) * 150}
                  r="4"
                  fill="#FB923C"
                  className="hover:r-6 transition-all cursor-pointer"
                />
              ))}
            </svg>
            
            {/* X-axis labels */}
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              {chartData.map((d, i) => (
                <span key={i}>{d.month}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-4 flex flex-col justify-between">
          <button className="bg-orange-100 hover:bg-orange-200 text-orange-700 px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Download CSV</span>
          </button>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">675,451</div>
            <div className="text-sm text-gray-500">8 March 2024</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClickSummary;