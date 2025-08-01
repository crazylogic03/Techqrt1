import React from 'react';
import { Eye, MousePointer } from 'lucide-react';

const MostPerformed = () => {
  const campaigns = [
    {
      id: '#ADS001245',
      title: '50% OFF Floor Lamp Get it Now!',
      conversion: '$63.04',
      engagement: '5,412k'
    },
    {
      id: '#ADS001245', 
      title: '50% OFF Floor Lamp Get it Now!',
      conversion: '$63.04',
      engagement: '5,412k'
    },
    {
      id: '#ADS001245',
      title: '50% OFF Floor Lamp Get it Now!', 
      conversion: '$63.04',
      engagement: '5,412k'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Most Performed Campaign</h3>
      
      <div className="space-y-4">
        {campaigns.map((campaign, index) => (
          <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
            <div className="text-sm text-gray-500 mb-1">{campaign.id}</div>
            <div className="font-medium text-gray-900 text-sm mb-3">{campaign.title}</div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MousePointer className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Conversion</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{campaign.conversion}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Eye className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Engagement</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{campaign.engagement}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MostPerformed;