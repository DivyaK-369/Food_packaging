import React from 'react';
import { ArrowDown, CheckCircle2, Layers, Cpu, ShieldAlert, Sparkles, Box, BarChart3, Scale, ShieldCheck } from 'lucide-react';

export default function PipelineFlowchart({ currentStep, setStep }) {
  const steps = [
    { id: 1, title: 'FOOD COMMODITY', category: 'Input Stage', icon: Box, color: 'from-amber-500 to-orange-600' },
    { id: 2, title: 'Food Characteristics', category: 'Biochemical Data', icon: Layers, color: 'from-orange-500 to-amber-600' },
    { id: 3, title: 'Storage & Transport', category: 'Environmental Dynamics', icon: Scale, color: 'from-yellow-500 to-amber-500' },
    { id: 4, title: 'Deterioration Analysis', category: 'Kinetic Degradation', icon: ShieldAlert, color: 'from-red-500 to-rose-600' },
    { id: 5, title: 'Packaging Database', category: 'Substrates & Laminates', icon: Box, color: 'from-cyan-500 to-blue-600' },
    { id: 6, title: 'Scientific Rule Engine', category: 'Thermodynamics & Rules', icon: Cpu, color: 'from-blue-500 to-indigo-600' },
    { id: 7, title: 'OTR / WVTR / MAP Model', category: 'Physics Permeation', icon: BarChart3, color: 'from-indigo-500 to-purple-600' },
    { id: 8, title: 'AI Ranking Engine', category: 'Multi-Criteria Decision', icon: Sparkles, color: 'from-purple-500 to-fuchsia-600' },
    { id: 9, title: 'MATERIAL | STRUCTURE | SPECS', category: 'Tri-Spec Breakdown', icon: Layers, color: 'from-fuchsia-500 to-pink-600' },
    { id: 10, title: 'Shelf-Life Estimate', category: 'Decay Simulation', icon: BarChart3, color: 'from-emerald-500 to-teal-600' },
    { id: 11, title: 'Cost + Sustainability', category: 'LCA & Eco-Score', icon: Scale, color: 'from-teal-500 to-cyan-600' },
    { id: 12, title: 'Regulatory Screening', category: 'FDA / EU Compliance', icon: ShieldCheck, color: 'from-cyan-500 to-sky-600' },
    { id: 13, title: 'EXPLAINABLE RESULT', category: 'XAI Report Output', icon: CheckCircle2, color: 'from-sky-400 via-indigo-500 to-emerald-400' }
  ];

  return (
    <div className="glass-panel rounded-2xl p-6 mb-8 border border-slate-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span>Interactive Scientific Pipeline Visualizer</span>
          </h3>
          <p className="text-xs text-slate-400">Click any stage in the flow to inspect calculation mechanics</p>
        </div>
        <div className="text-xs font-mono px-3 py-1 rounded-full bg-slate-800 text-cyan-300 border border-slate-700">
          Step {currentStep} of 13
        </div>
      </div>

      {/* Grid Flow diagram for high density layout */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          const isActive = currentStep === s.id;
          const isPassed = currentStep > s.id;

          return (
            <div key={s.id} className="relative flex flex-col items-center">
              <button
                onClick={() => setStep(s.id)}
                className={`w-full text-left p-3 rounded-xl transition-all duration-300 border flex flex-col justify-between min-h-[105px] ${
                  isActive
                    ? 'glass-panel-glow border-cyan-400 bg-cyan-950/40 text-white transform scale-105 shadow-xl shadow-cyan-500/20'
                    : isPassed
                    ? 'bg-slate-900/90 border-slate-700/80 text-slate-300 hover:border-slate-500'
                    : 'bg-slate-950/40 border-slate-850 text-slate-500 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-bold ${
                    isActive ? 'bg-cyan-500 text-black' : isPassed ? 'bg-slate-800 text-cyan-400' : 'bg-slate-800/60 text-slate-500'
                  }`}>
                    #{s.id}
                  </span>
                  {isPassed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                  )}
                </div>

                <div className="mt-1">
                  <div className={`text-xs font-bold leading-tight ${isActive ? 'text-cyan-300' : isPassed ? 'text-white' : 'text-slate-400'}`}>
                    {s.title}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">{s.category}</div>
                </div>
              </button>

              {/* Connector Arrow */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-2 top-1/2 transform -translate-y-1/2 z-10">
                  <span className="text-slate-600 text-xs font-bold">→</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
