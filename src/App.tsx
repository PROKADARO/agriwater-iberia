/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TopNav } from './components/TopNav';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { DigitalTwin } from './components/DigitalTwin';
import { AIInsights } from './components/AIInsights';
import { SolarAnalytics } from './components/SolarAnalytics';
import { FinancialROI } from './components/FinancialROI';
import { Support } from './components/Support';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'digital-twin':
        return <DigitalTwin />;
      case 'ai-insights':
        return <AIInsights />;
      case 'solar':
        return <SolarAnalytics />;
      case 'financial':
        return <FinancialROI />;
      case 'support':
        return <Support />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <TopNav />
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="pt-16 md:pl-64 min-h-screen">
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
      
      {/* Mobile Navigation (Bottom Bar) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-200 z-50 flex items-center justify-around px-2">
        <MobileNavItem 
          id="dashboard" 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          label="Home" 
          icon="LayoutDashboard" 
        />
        <MobileNavItem 
          id="digital-twin" 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          label="Twin" 
          icon="Binary" 
        />
        <MobileNavItem 
          id="ai-insights" 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          label="AI" 
          icon="BrainCircuit" 
        />
        <MobileNavItem 
          id="solar" 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          label="Solar" 
          icon="Sun" 
        />
        <MobileNavItem 
          id="financial" 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          label="ROI" 
          icon="Euro" 
        />
      </div>
    </div>
  );
}

import * as Icons from 'lucide-react';

function MobileNavItem({ id, activeTab, setActiveTab, label, icon }: any) {
  const Icon = (Icons as any)[icon];
  const isActive = activeTab === id;
  
  return (
    <button 
      onClick={() => setActiveTab(id)}
      className="flex flex-col items-center gap-1"
    >
      <div className={cn(
        "p-1.5 rounded-lg transition-colors",
        isActive ? "bg-emerald-100 text-emerald-700" : "text-slate-400"
      )}>
        <Icon className="w-5 h-5" />
      </div>
      <span className={cn(
        "text-[10px] font-bold uppercase tracking-tight",
        isActive ? "text-emerald-700" : "text-slate-400"
      )}>
        {label}
      </span>
    </button>
  );
}

import { cn } from './lib/utils';
