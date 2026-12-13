import React, { useState } from 'react';
import { PACKAGING_MATERIALS } from '../data/packagingDatabase';
import { Database, Search, ShieldCheck, Leaf, DollarSign, Layers } from 'lucide-react';

export default function PackagingDatabaseExplorer() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const filteredMaterials = PACKAGING_MATERIALS.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || m.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || m.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="glass-panel-glow rounded-2xl p-6 border border-cyan-500/30">
        <div className="flex items-center space-x-3 mb-2">
          <Database className="w-6 h-6 text-cyan-400" />
          <h2 className="text-2xl font-bold text-white">Packaging Materials & Laminates Database</h2>
        </div>
        <p className="text-sm text-slate-300">
          Integrated scientific database of polymers, bio-resins, metallized substrates, and paperboard barrier laminates.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-900/80 p-4 rounded-xl border border-slate-800">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search material or layer name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex space-x-2">
          {['All', 'High Barrier Synthetic', 'Metallized Synthetic', 'Bio-Based Compostable', 'Active Respiration Film', 'Paper Composite'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterCategory === cat ? 'bg-cyan-500 text-black font-bold' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Material Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredMaterials.map(m => (
          <div key={m.id} className="glass-panel rounded-2xl p-5 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  {m.category}
                </span>
                <h3 className="text-lg font-bold text-white mt-1">{m.name}</h3>
                <p className="text-xs text-slate-400">{m.type} • {m.thicknessMicrons} µm</p>
              </div>
              <div className="text-right font-mono">
                <div className="text-sm font-bold text-emerald-400">${m.sustainability.costPer1000PacksUSD}</div>
                <div className="text-[10px] text-slate-500">per 1k units</div>
              </div>
            </div>

            {/* Layer Breakdown */}
            <div className="space-y-1">
              <div className="text-xs font-mono text-slate-400 flex items-center space-x-1">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                <span>Layer Architecture ({m.layers.length} Layers):</span>
              </div>
              <div className="p-2 rounded bg-slate-900/90 border border-slate-800 space-y-1">
                {m.layers.map((l, i) => (
                  <div key={i} className="flex justify-between text-[11px]">
                    <span className="text-slate-300">{l.name}</span>
                    <span className="font-mono text-indigo-400">{l.thickness > 0 ? `${l.thickness}µm` : ''}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2 rounded bg-slate-900/60 flex justify-between">
                <span className="text-slate-400">OTR (23°C):</span>
                <span className="text-cyan-300 font-bold">{m.performance.otr23C} cc</span>
              </div>
              <div className="p-2 rounded bg-slate-900/60 flex justify-between">
                <span className="text-slate-400">WVTR (38°C):</span>
                <span className="text-cyan-300 font-bold">{m.performance.wvtr38C} g</span>
              </div>
              <div className="p-2 rounded bg-slate-900/60 flex justify-between">
                <span className="text-slate-400">Carbon:</span>
                <span className="text-emerald-300 font-bold">{m.sustainability.carbonFootprintGramsCO2ePerM2}g CO₂e</span>
              </div>
              <div className="p-2 rounded bg-slate-900/60 flex justify-between">
                <span className="text-slate-400">Recycle Grade:</span>
                <span className="text-amber-300 font-bold">{m.sustainability.recyclabilityGrade}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
