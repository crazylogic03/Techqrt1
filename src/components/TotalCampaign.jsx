import React from 'react';

const TotalCampaign = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Total Campaign</h3>
      
      <div className="mb-4">
        <div className="text-3xl font-bold text-gray-900">67,124</div>
        <div className="text-sm text-gray-500">+4% from last week</div>
      </div>

      {/* Curved line chart */}
      <div className="h-16 relative">
        <svg className="w-full h-full" viewBox="0 0 200 60">
          <path
            d="M 0,40 Q 50,20 100,30 T 200,25"
            stroke="#000"
            strokeWidth="2"
            fill="none"
            className="drop-shadow-sm"
          />
          <circle cx="200" cy="25" r="3" fill="#000" />
        </svg>
      </div>
    </div>
  );
};

export default TotalCampaign;