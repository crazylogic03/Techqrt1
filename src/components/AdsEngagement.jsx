import React from 'react';
import { MoreVertical } from 'lucide-react';

const AdsEngagement = () => {
  const data = [
    { label: '01', orange: 60, purple: 80 },
    { label: '02', orange: 45, purple: 70 },
    { label: '03', orange: 75, purple: 65 },
    { label: '04', orange: 85, purple: 90 },
    { label: '05', orange: 40, purple: 85 },
    { label: '06', orange: 90, purple: 75 },
    { label: '07', orange: 70, purple: 95 },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Ads Engagement</h3>
        <MoreVertical className="w-5 h-5 text-gray-400 cursor-pointer" />
      </div>

      <div className="h-48 flex items-end justify-between space-x-4 mb-6">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center space-y-2 flex-1">
            <div className="w-full flex flex-col items-center space-y-1">
              <div
                className="w-6 bg-purple-600 rounded-t-sm"
                style={{ height: `${(item.purple / 100) * 120}px` }}
              />
              <div
                className="w-6 bg-orange-500 rounded-b-sm"
                style={{ height: `${(item.orange / 100) * 120}px` }}
              />
            </div>
            <span className="text-xs text-gray-500">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
          <span className="text-sm text-gray-600">45%</span>
          <span className="text-xs text-gray-400">Clicks</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
          <span className="text-sm text-gray-600">52%</span>
          <span className="text-xs text-gray-400">Views</span>
        </div>
      </div>
    </div>
  );
};

export default AdsEngagement;