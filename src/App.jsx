import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ClickSummary from './components/ClickSummary';
import TrendingAds from './components/TrendingAds';
import AdsEngagement from './components/AdsEngagement';
import BalanceSection from './components/BalanceSection';
import TotalCampaign from './components/TotalCampaign';
import MostPerformed from './components/MostPerformed';
import CampaignGoals from './components/CampaignGoals';
import TargetStatistics from './components/TargetStatistics';
import Insight from './components/Insight';

function App() {
  const [activeTab, setActiveTab] = useState('Monthly');

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-12 gap-6">
            {/* Left Column - Main Content */}
            <div className="col-span-8 space-y-6">
              <ClickSummary activeTab={activeTab} setActiveTab={setActiveTab} />
              
              <div className="grid grid-cols-2 gap-6">
                <AdsEngagement />
                <BalanceSection />
              </div>
              
              <Insight />
            </div>
            
            {/* Right Column - Sidebar Content */}
            <div className="col-span-4 space-y-6">
              <TrendingAds />
              <TotalCampaign />
              <MostPerformed />
              <CampaignGoals />
              <TargetStatistics />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;