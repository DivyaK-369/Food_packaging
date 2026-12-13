import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Cell } from 'recharts';
import { Layers, ShieldCheck, Sparkles, Scale, AlertTriangle, FileSpreadsheet, ArrowRight, CheckCircle } from 'lucide-react';

export default function ExplainableResultCard({ result, commodity, storage, onOpenReport }) {
  const { material, simulation, totalScore, scores, xaiAttribution } = result;

  return (
    <div className="space-y-6">
      {/* Top Banner: Winning Recommendation */}
      <div className="glass-panel-glow rounded-2xl p-6 border border-cyan-500/40 relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles className="w-48 h-48 text-cyan-400" />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                AI #1 TOP RANKED PACKAGING
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                SCORE: {totalScore} / 100
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{material.name}</h2>
            <p className="text-sm text-slate-300 mt-1">{material.type} • {material.thicknessMicrons} µm Total Thickness</p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenReport}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-lg shadow-cyan-500/25 transition-all"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Export Technical Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* TRI-SPEC BREAKDOWN: MATERIAL, STRUCTURE, SPECS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 1. MATERIAL */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800">
          <div className="flex items-center space-x-2 mb-3 text-cyan-400 font-bold border-b border-slate-800 pb-2">
            <Layers className="w-5 h-5" />
            <span>1. MATERIAL SELECTION</span>
          </div>
          <div className="space-y-2 text-xs">
            <div>
              <span className="text-slate-400">Category:</span>
              <span className="text-white font-semibold ml-2">{material.category}</span>
            </div>
            <div>
              <span className="text-slate-400">Substrate Class:</span>
              <span className="text-white font-semibold ml-2">{material.type}</span>
            </div>
            <div>
              <span className="text-slate-400">PFAS Status:</span>
              <span className="text-emerald-400 font-semibold ml-2">100% PFAS-Free Certified</span>
            </div>
            <div>
              <span className="text-slate-400">Bio Content:</span>
              <span className="text-cyan-300 font-semibold ml-2">{material.sustainability.biobasedContentPct}% Bio-Based</span>
            </div>
          </div>
        </div>

        {/* 2. STRUCTURE */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800">
          <div className="flex items-center space-x-2 mb-3 text-indigo-400 font-bold border-b border-slate-800 pb-2">
            <Layers className="w-5 h-5" />
            <span>2. STRUCTURE & LAMINATE</span>
          </div>
          <div className="space-y-2 text-xs">
            <div className="text-slate-300 font-semibold mb-1">Layer Composition Schematic:</div>
            {material.layers.map((l, idx) => (
              <div key={idx} className="p-2 rounded bg-slate-900/80 border border-slate-800">
                <div className="flex justify-between font-mono text-[11px] text-indigo-300">
                  <span>{l.name}</span>
                  <span>{l.thickness > 0 ? `${l.thickness}µm` : ''}</span>
                </div>
                <div className="text-[10px] text-slate-400">{l.purpose}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. SPECS */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800">
          <div className="flex items-center space-x-2 mb-3 text-purple-400 font-bold border-b border-slate-800 pb-2">
            <Layers className="w-5 h-5" />
            <span>3. TECHNICAL SPECS</span>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between p-2 rounded bg-slate-900/60">
              <span className="text-slate-400">OTR (23°C, 0% RH):</span>
              <span className="font-mono font-bold text-cyan-300">{material.performance.otr23C} cc/m²/day</span>
            </div>
            <div className="flex justify-between p-2 rounded bg-slate-900/60">
              <span className="text-slate-400">WVTR (38°C, 90% RH):</span>
              <span className="font-mono font-bold text-cyan-300">{material.performance.wvtr38C} g/m²/day</span>
            </div>
            <div className="flex justify-between p-2 rounded bg-slate-900/60">
              <span className="text-slate-400">Light Transmission UV:</span>
              <span className="font-mono font-bold text-cyan-300">{material.performance.lightTransmissionUV}%</span>
            </div>
            <div className="flex justify-between p-2 rounded bg-slate-900/60">
              <span className="text-slate-400">Seal Strength:</span>
              <span className="font-mono font-bold text-cyan-300">{material.performance.sealStrengthN} N/15mm</span>
            </div>
          </div>
        </div>
      </div>

      {/* SHELF LIFE SIMULATION CHART & ECO/REG MATRIX */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Kinetic Quality Decay Chart */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h4 className="font-bold text-white text-base">Kinetic Shelf-Life Decay Simulation</h4>
              <p className="text-xs text-slate-400">Quality Index % vs Days at {storage.temperature}°C, {storage.relativeHumidity}% RH</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-extrabold text-emerald-400 font-mono">
                {simulation.estimatedShelfLifeDays} Days
              </span>
              <span className="block text-[10px] text-slate-400 font-mono">Estimated Freshness</span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={simulation.timePoints}>
                <defs>
                  <linearGradient id="gradOptimal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="gradUnpackaged" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" label={{ value: 'Days', position: 'insideBottom', offset: -5 }} />
                <YAxis stroke="#64748b" domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Area type="monotone" dataKey="RecommendedPack" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#gradOptimal)" name="Recommended Packaging" />
                <Area type="monotone" dataKey="Unpackaged" stroke="#ef4444" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#gradUnpackaged)" name="Unpackaged" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* EXPLAINABLE AI (XAI) DECISION TREE */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold text-white text-base flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Explainable AI (XAI) Decision Rationale</span>
              </h4>
              <p className="text-xs text-slate-400">Feature importance weights driven by biochemical risk analysis</p>
            </div>
          </div>

          <div className="space-y-3">
            {xaiAttribution.map((item, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between items-center text-xs mb-1">
                  <span className="font-medium text-slate-200">{item.feature}</span>
                  <span className="font-mono text-cyan-400 font-bold">{item.score} / 100 ({item.weight})</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      item.score > 80 ? 'bg-gradient-to-r from-cyan-400 to-emerald-400' : 'bg-gradient-to-r from-amber-400 to-indigo-500'
                    }`}
                    style={{ width: `${item.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 rounded-lg bg-cyan-950/30 border border-cyan-500/30 text-xs text-cyan-200">
            <span className="font-bold">XAI Summary:</span> This packaging laminate was selected because it matches the critical limit for {commodity.name} ({commodity.characteristics.microbialSensitivity}) while minimizing carbon footprint to {material.sustainability.carbonFootprintGramsCO2ePerM2} g CO₂e/m².
          </div>
        </div>
      </div>
    </div>
  );
}
