import React from 'react';
import { Package, Activity, Database, ShieldCheck, Sparkles, Cpu } from 'lucide-react';

export default function Header({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'pipeline', label: 'Recommendation Pipeline', icon: Activity, badge: 'Flowchart AI' },
    { id: 'simulator', label: 'What-If Simulator', icon: Cpu, badge: 'Live Sandbox' },
    { id: 'database', label: 'Packaging Database', icon: Database, badge: 'Materials' },
    { id: 'compliance', label: 'Regulatory Passport', icon: ShieldCheck, badge: 'FDA / EU' },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800 bg-[#0b0f19]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('pipeline')}>
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-cyan-500 via-sky-500 to-indigo-600 shadow-lg shadow-cyan-500/20 text-white">
              <Package className="w-6 h-6 animate-pulse-slow" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold tracking-tight text-white">PackScientist</span>
                <span className="px-2 py-0.5 text-xs font-mono font-semibold rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  AI v2.4
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">Food Commodity & Shelf-Life Recommendation Engine</p>
            </div>
          </div>

          {/* Nav Tabs */}
          <nav className="flex space-x-1 sm:space-x-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-cyan-300 border border-cyan-500/40 shadow-inner'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span className="hidden sm:inline">{tab.label}</span>
                  {isActive && (
                    <span className="hidden md:inline text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-cyan-400/20 text-cyan-300">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick AI Action */}
          <div className="hidden lg:flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('pipeline')}
              className="flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-md shadow-cyan-500/20 transition-all transform hover:scale-105"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
              <span>Run AI Evaluation</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
