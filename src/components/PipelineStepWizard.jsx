import React, { useState } from 'react';
import { COMMODITY_DATABASE } from '../data/commodities';
import { PACKAGING_MATERIALS } from '../data/packagingDatabase';
import { rankPackagingSolutions } from '../engine/physicsModel';
import ExplainableResultCard from './ExplainableResultCard';
import { ChevronRight, ChevronLeft, Sparkles, Box, ShieldAlert, Cpu, BarChart3, Scale, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function PipelineStepWizard({ currentStep, setStep, onOpenReport }) {
  // Wizard state
  const [selectedCommodity, setSelectedCommodity] = useState(COMMODITY_DATABASE[0]);
  const [storageConditions, setStorageConditions] = useState(COMMODITY_DATABASE[0].defaultStorage);

  // When commodity changes, update default storage conditions
  const handleSelectCommodity = (c) => {
    setSelectedCommodity(c);
    setStorageConditions(c.defaultStorage);
  };

  // Run scientific ranking engine
  const rankingResults = rankPackagingSolutions(selectedCommodity, storageConditions);
  const topResult = rankingResults[0];

  return (
    <div className="space-y-6">
      {/* Wizard Header Nav Controls */}
      <div className="flex justify-between items-center bg-slate-900/80 p-4 rounded-xl border border-slate-800">
        <button
          disabled={currentStep === 1}
          onClick={() => setStep(Math.max(1, currentStep - 1))}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Step</span>
        </button>

        <div className="text-sm font-mono text-cyan-300 font-bold">
          Step {currentStep} : {getStepTitle(currentStep)}
        </div>

        <button
          disabled={currentStep === 13}
          onClick={() => setStep(Math.min(13, currentStep + 1))}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white disabled:opacity-40 disabled:cursor-not-allowed shadow-md shadow-cyan-500/20"
        >
          <span>Next Step</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* STEP CONTENT SWITCH */}
      {currentStep === 1 && (
        <div className="glass-panel rounded-2xl p-6 border border-slate-800">
          <h3 className="text-xl font-bold text-white mb-2 flex items-center space-x-2">
            <Box className="w-6 h-6 text-amber-400" />
            <span>Step 1: Select Food Commodity</span>
          </h3>
          <p className="text-sm text-slate-400 mb-6">Choose a food commodity baseline to load its biochemical profile and decay thresholds.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMMODITY_DATABASE.map((c) => (
              <div
                key={c.id}
                onClick={() => handleSelectCommodity(c)}
                className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                  selectedCommodity.id === c.id
                    ? 'glass-panel-glow border-amber-400 bg-amber-950/30 text-white'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl">{c.icon}</span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-amber-400 border border-slate-700">
                    {c.category}
                  </span>
                </div>
                <h4 className="font-bold text-white text-base">{c.name}</h4>
                <div className="text-xs text-slate-400 mt-2 space-y-1">
                  <div>Moisture: <span className="text-slate-200">{c.characteristics.moistureContent}</span></div>
                  <div>Water Activity (a_w): <span className="text-slate-200">{c.characteristics.waterActivity}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <div className="glass-panel rounded-2xl p-6 border border-slate-800">
          <h3 className="text-xl font-bold text-white mb-2 flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-orange-400" />
            <span>Step 2: Food Characteristics Engine ({selectedCommodity.name})</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-sm">
              <div className="text-cyan-400 font-bold border-b border-slate-800 pb-1">Biochemical Parameters</div>
              <div className="flex justify-between"><span>Water Activity (a_w):</span><span className="font-mono text-white">{selectedCommodity.characteristics.waterActivity}</span></div>
              <div className="flex justify-between"><span>Lipid Content:</span><span className="font-mono text-white">{selectedCommodity.characteristics.lipidContent}</span></div>
              <div className="flex justify-between"><span>pH Level:</span><span className="font-mono text-white">{selectedCommodity.characteristics.pH}</span></div>
              <div className="flex justify-between"><span>Max O₂ Limit:</span><span className="font-mono text-white">{selectedCommodity.characteristics.maxOxygenLimit}%</span></div>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-sm">
              <div className="text-indigo-400 font-bold border-b border-slate-800 pb-1">Respiration & Sensitivity</div>
              <div className="flex justify-between"><span>Respiration Rate (O₂):</span><span className="font-mono text-white">{selectedCommodity.characteristics.respirationRateO2} ml/kg·hr</span></div>
              <div className="flex justify-between"><span>Respiration Rate (CO₂):</span><span className="font-mono text-white">{selectedCommodity.characteristics.respirationRateCO2} ml/kg·hr</span></div>
              <div className="flex justify-between"><span>Light Sensitivity:</span><span className="font-mono text-amber-300">{selectedCommodity.characteristics.lightSensitivity}</span></div>
              <div className="flex justify-between"><span>Microbial Risk:</span><span className="font-mono text-rose-400">{selectedCommodity.characteristics.microbialSensitivity}</span></div>
            </div>
          </div>
        </div>
      )}

      {currentStep === 3 && (
        <div className="glass-panel rounded-2xl p-6 border border-slate-800">
          <h3 className="text-xl font-bold text-white mb-2 flex items-center space-x-2">
            <Scale className="w-6 h-6 text-yellow-400" />
            <span>Step 3: Storage & Transport Conditions</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">Temperature (°C): {storageConditions.temperature}°C</label>
              <input
                type="range" min="-5" max="40" value={storageConditions.temperature}
                onChange={(e) => setStorageConditions({ ...storageConditions, temperature: Number(e.target.value) })}
                className="w-full accent-cyan-400"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">Relative Humidity (RH %): {storageConditions.relativeHumidity}%</label>
              <input
                type="range" min="10" max="98" value={storageConditions.relativeHumidity}
                onChange={(e) => setStorageConditions({ ...storageConditions, relativeHumidity: Number(e.target.value) })}
                className="w-full accent-cyan-400"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">Target Storage Duration (Days): {storageConditions.durationDays} Days</label>
              <input
                type="range" min="5" max="365" value={storageConditions.durationDays}
                onChange={(e) => setStorageConditions({ ...storageConditions, durationDays: Number(e.target.value) })}
                className="w-full accent-cyan-400"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">Light Exposure (Lux): {storageConditions.lightExposureLux} Lux</label>
              <input
                type="range" min="0" max="2000" step="50" value={storageConditions.lightExposureLux}
                onChange={(e) => setStorageConditions({ ...storageConditions, lightExposureLux: Number(e.target.value) })}
                className="w-full accent-cyan-400"
              />
            </div>
          </div>
        </div>
      )}

      {currentStep === 4 && (
        <div className="glass-panel rounded-2xl p-6 border border-slate-800">
          <h3 className="text-xl font-bold text-white mb-2 flex items-center space-x-2">
            <ShieldAlert className="w-6 h-6 text-red-400" />
            <span>Step 4: Deterioration Analysis</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {selectedCommodity.deteriorationModes.map((dm, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-white text-sm">{dm.mode}</span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                    dm.riskLevel === 'Critical' ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {dm.riskLevel} Risk
                  </span>
                </div>
                <div className="text-xs text-slate-400 mt-1">Critical Failure Factor: <span className="text-slate-200">{dm.criticalFactor}</span></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEPS 5 - 12 Summary Step Indicators */}
      {currentStep >= 5 && currentStep <= 12 && (
        <div className="glass-panel rounded-2xl p-6 border border-slate-800">
          <h3 className="text-xl font-bold text-white mb-2 flex items-center space-x-2">
            <Cpu className="w-6 h-6 text-indigo-400" />
            <span>Step {currentStep}: {getStepTitle(currentStep)}</span>
          </h3>
          <p className="text-sm text-slate-400 mb-4">Scientific parameters computed & verified against active database.</p>
          
          <div className="p-4 rounded-xl bg-slate-900/90 border border-indigo-500/30 font-mono text-xs space-y-2 text-indigo-200">
            <div>✓ Packaging Catalog Evaluated: {PACKAGING_MATERIALS.length} Substrate Multilayers</div>
            <div>✓ OTR Calculated: {topResult.simulation.effectiveOTR} cc/m²/day</div>
            <div>✓ WVTR Calculated: {topResult.simulation.effectiveWVTR} g/m²/day</div>
            <div>✓ Estimated Freshness Horizon: {topResult.simulation.estimatedShelfLifeDays} Days</div>
            <div>✓ Top Ranked Material: {topResult.material.name} (Score: {topResult.totalScore})</div>
          </div>
        </div>
      )}

      {/* STEP 13: EXPLAINABLE RESULT */}
      {currentStep === 13 && (
        <ExplainableResultCard
          result={topResult}
          commodity={selectedCommodity}
          storage={storageConditions}
          onOpenReport={onOpenReport}
        />
      )}
    </div>
  );
}

function getStepTitle(step) {
  const titles = [
    '', 'FOOD COMMODITY', 'Food Characteristics', 'Storage & Transport',
    'Deterioration Analysis', 'Packaging Database', 'Scientific Rule Engine',
    'OTR / WVTR / MAP Model', 'AI Ranking Engine', 'MATERIAL | STRUCTURE | SPECS',
    'Shelf-Life Estimate', 'Cost + Sustainability', 'Regulatory Screening', 'EXPLAINABLE RESULT'
  ];
  return titles[step] || '';
}
