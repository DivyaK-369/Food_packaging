import React, { useState } from 'react';
import { COMMODITY_DATABASE } from '../data/commodities';
import { PACKAGING_MATERIALS } from '../data/packagingDatabase';
import { simulateShelfLife, calculateOTR, calculateWVTR } from '../engine/physicsModel';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Cpu, Sliders, Thermometer, Droplets, Clock, Flame, ShieldCheck, Sparkles } from 'lucide-react';

export default function InteractiveSimulator() {
  const [commodity, setCommodity] = useState(COMMODITY_DATABASE[0]);
  const [material, setMaterial] = useState(PACKAGING_MATERIALS[0]);
  const [temperature, setTemperature] = useState(4);
  const [rh, setRh] = useState(90);
  const [thicknessMultiplier, setThicknessMultiplier] = useState(1.0);
  const [lux, setLux] = useState(200);

  // Compute live physics scaling
  const effectiveOTR = calculateOTR(material.performance.otr23C / thicknessMultiplier, temperature);
  const effectiveWVTR = calculateWVTR(material.performance.wvtr38C / thicknessMultiplier, temperature, rh);
  
  const simulation = simulateShelfLife(
    commodity,
    { temperature, relativeHumidity: rh, durationDays: 30, lightExposureLux: lux },
    {
      ...material,
      performance: {
        ...material.performance,
        otr23C: material.performance.otr23C / thicknessMultiplier,
        wvtr38C: material.performance.wvtr38C / thicknessMultiplier
      }
    }
  );

  // Radar metrics data
  const radarData = [
    { metric: 'O₂ Barrier', value: Math.min(100, Math.max(10, 100 - (effectiveOTR * 2))) },
    { metric: 'Moisture Lock', value: Math.min(100, Math.max(10, 100 - (effectiveWVTR * 15))) },
    { metric: 'Eco Rating', value: material.sustainability.recyclabilityIndex },
    { metric: 'Cost Value', value: Math.max(10, 100 - material.sustainability.costPer1000PacksUSD) },
    { metric: 'Seal Integrity', value: material.performance.sealStrengthN * 2 },
  ];

  return (
    <div className="space-y-6">
      <div className="glass-panel-glow rounded-2xl p-6 border border-cyan-500/30">
        <div className="flex items-center space-x-3 mb-2">
          <Cpu className="w-6 h-6 text-cyan-400 animate-pulse" />
          <h2 className="text-2xl font-bold text-white">Live "What-If" Physics & Barrier Simulator</h2>
        </div>
        <p className="text-sm text-slate-300">
          Adjust environmental parameters and packaging barrier thickness to observe real-time kinetics and freshness projection.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Column */}
        <div className="glass-panel rounded-2xl p-5 border border-slate-800 space-y-5">
          <div className="flex items-center space-x-2 font-bold text-white border-b border-slate-800 pb-2">
            <Sliders className="w-5 h-5 text-cyan-400" />
            <span>Simulation Controls</span>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Target Food Commodity</label>
            <select
              value={commodity.id}
              onChange={(e) => setCommodity(COMMODITY_DATABASE.find(c => c.id === e.target.value))}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm text-white focus:border-cyan-400 outline-none"
            >
              {COMMODITY_DATABASE.map(c => (
                <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1">Packaging Substrate</label>
            <select
              value={material.id}
              onChange={(e) => setMaterial(PACKAGING_MATERIALS.find(m => m.id === e.target.value))}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm text-white focus:border-cyan-400 outline-none"
            >
              {PACKAGING_MATERIALS.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
              <span>Temperature: {temperature}°C</span>
              <Thermometer className="w-4 h-4 text-rose-400" />
            </div>
            <input
              type="range" min="-5" max="40" value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full accent-rose-400"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
              <span>Relative Humidity: {rh}%</span>
              <Droplets className="w-4 h-4 text-cyan-400" />
            </div>
            <input
              type="range" min="10" max="98" value={rh}
              onChange={(e) => setRh(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
              <span>Film Thickness Scaling: {thicknessMultiplier}x ({Math.round(material.thicknessMicrons * thicknessMultiplier)}µm)</span>
            </div>
            <input
              type="range" min="0.5" max="3.0" step="0.1" value={thicknessMultiplier}
              onChange={(e) => setThicknessMultiplier(Number(e.target.value))}
              className="w-full accent-indigo-400"
            />
          </div>

          <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1 font-mono text-xs text-slate-300">
            <div className="flex justify-between"><span>Effective OTR:</span><span className="text-cyan-400 font-bold">{effectiveOTR.toFixed(2)} cc/m²/day</span></div>
            <div className="flex justify-between"><span>Effective WVTR:</span><span className="text-cyan-400 font-bold">{effectiveWVTR.toFixed(2)} g/m²/day</span></div>
            <div className="flex justify-between"><span>Shelf Life:</span><span className="text-emerald-400 font-bold">{simulation.estimatedShelfLifeDays} Days</span></div>
          </div>
        </div>

        {/* Charts Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel rounded-2xl p-5 border border-slate-800">
            <h3 className="text-base font-bold text-white mb-2">Live Dynamic Shelf-Life Decay Chart</h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={simulation.timePoints}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="day" stroke="#64748b" label={{ value: 'Days in Storage', position: 'insideBottom', offset: -5 }} />
                  <YAxis stroke="#64748b" domain={[0, 100]} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                  <Legend />
                  <Line type="monotone" dataKey="RecommendedPack" stroke="#10b981" strokeWidth={3} dot={false} name="Simulated Film Barrier" />
                  <Line type="monotone" dataKey="Unpackaged" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Unpackaged Control" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Performance Radar */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-800">
            <h3 className="text-base font-bold text-white mb-2">Multidimensional Performance Radar</h3>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="metric" stroke="#94a3b8" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                  <Radar name="Film Performance" dataKey="value" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.4} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
