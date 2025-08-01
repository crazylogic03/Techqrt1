import React from 'react';
import { MoreVertical } from 'lucide-react';

const TrendingAds = () => {
  const ads = [
    {
      title: 'Game Online Vouchers 20% OFF',
      date: 'Published on 5 June 2024',
      visitors: '672k',
    },
    {
      title: '15% OFF Granite Stone',
      date: 'Published on 5 June 2024', 
      visitors: '672k',
    },
    {
      title: '50% OFF Floor Lamp Get it Now!',
      date: 'Published on 5 June 2024',
      visitors: '672k',
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Trending Ads</h3>
        <MoreVertical className="w-5 h-5 text-gray-400 cursor-pointer" />
      </div>

      <div className="space-y-4">
        {ads.map((ad, index) => (
          <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex-1">
              <h4 className="font-medium text-gray-900 text-sm">{ad.title}</h4>
              <p className="text-xs text-gray-500 mt-1">{ad.date}</p>
            </div>
            <div className="flex items-center space-x-3">
              {/* Mini chart visualization */}
              <div className="w-8 h-6 flex items-end space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-gray-800 rounded-sm"
                    style={{
                      width: '2px',
                      height: `${Math.random() * 100}%`,
                      minHeight: '20%'
                    }}
                  />
                ))}
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">{ad.visitors}</p>
                <p className="text-xs text-gray-500">Visitors</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingAds;