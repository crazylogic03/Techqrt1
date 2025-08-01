import React from 'react';

const CampaignGoals = () => {
  const platforms = [
    { name: 'Show All', color: 'bg-gray-600', campaigns: '87,124 Campaign', active: true },
    { name: 'Facebook', color: 'bg-blue-600', campaigns: '87,124 Campaign' },
    { name: 'Instagram', color: 'bg-pink-500', campaigns: '87,124 Campaign' },
    { name: 'LinkedIn', color: 'bg-blue-700', campaigns: '87,124 Campaign' },
    { name: 'Google Business', color: 'bg-blue-500', campaigns: '87,124 Campaign' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Campaign Goal Summary</h3>
      
      <div className="space-y-3">
        {platforms.map((platform, index) => (
          <div
            key={index}
            className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
              platform.active ? 'bg-gray-100' : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center space-x-3">
              {platform.name === 'Show All' ? (
                <div className="w-6 h-6 bg-gray-600 rounded flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              ) : (
                <div className={`w-6 h-6 ${platform.color} rounded flex items-center justify-center`}>
                  <span className="text-white text-xs font-bold">
                    {platform.name.charAt(0)}
                  </span>
                </div>
              )}
              <span className="font-medium text-gray-900">{platform.name}</span>
            </div>
            <span className="text-sm text-gray-500">{platform.campaigns}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CampaignGoals;