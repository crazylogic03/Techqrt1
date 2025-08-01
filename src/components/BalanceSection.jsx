import React from 'react';

const BalanceSection = () => {
  const candlestickData = [
    { high: 80, low: 40, open: 60, close: 70 },
    { high: 75, low: 45, open: 50, close: 65 },
    { high: 85, low: 50, open: 65, close: 55 },
    { high: 90, low: 55, open: 70, close: 85 },
    { high: 80, low: 30, open: 60, close: 40 },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Your Balance</h3>
      
      <div className="mb-4">
        <div className="text-3xl font-bold text-gray-900">$244.55</div>
        <div className="flex items-center space-x-1 text-green-600 text-sm">
          <span>+2.7% than last week</span>
        </div>
      </div>

      {/* Candlestick Chart */}
      <div className="h-32 flex items-end justify-between space-x-2 mb-4">
        {candlestickData.map((candle, index) => (
          <div key={index} className="flex flex-col items-center relative flex-1">
            {/* High-Low line */}
            <div
              className="w-0.5 bg-gray-800"
              style={{
                height: `${((candle.high - candle.low) / 60) * 80}px`,
                marginBottom: `${((candle.open < candle.close ? candle.low : candle.close) / 100) * 80}px`
              }}
            />
            {/* Candle body */}
            <div
              className={`w-3 ${candle.close > candle.open ? 'bg-green-500' : 'bg-red-500'} absolute`}
              style={{
                height: `${(Math.abs(candle.close - candle.open) / 100) * 80}px`,
                bottom: `${(Math.min(candle.open, candle.close) / 100) * 80}px`
              }}
            />
          </div>
        ))}
      </div>

      {/* X-axis labels */}
      <div className="flex justify-between text-xs text-gray-500">
        {['01', '02', '03', '04', '05'].map((label, index) => (
          <span key={index}>{label}</span>
        ))}
      </div>
    </div>
  );
};

export default BalanceSection;