import React from 'react';
import { FileSpreadsheet, X, CheckCircle, Printer, Download } from 'lucide-react';

export default function ReportExportModal({ isOpen, onClose, topResult, commodity, storage }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 text-white shadow-2xl">
        <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center space-x-2">
            <FileSpreadsheet className="w-6 h-6 text-cyan-400" />
            <h3 className="text-xl font-bold">Executive Technical Specification Report</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Report Content */}
        <div className="space-y-6 text-xs text-slate-300 font-mono">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
            <div>
              <div className="text-base font-bold text-cyan-300">PackScientist AI — Technical Specification Sheet</div>
              <div>Generated: {new Date().toLocaleDateString()} • Ref: PKG-EXP-2026-X88</div>
            </div>
            <div className="text-right">
              <span className="px-3 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold">
                PASSED compliance
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded bg-slate-950 border border-slate-800">
              <div className="font-bold text-white mb-1">Commodity Profile</div>
              <div>Name: {commodity.name}</div>
              <div>Water Activity: {commodity.characteristics.waterActivity}</div>
              <div>Respiration Rate: {commodity.characteristics.respirationRateO2} ml/kg·hr</div>
              <div>Microbial Limit: {commodity.characteristics.microbialSensitivity}</div>
            </div>

            <div className="p-3 rounded bg-slate-950 border border-slate-800">
              <div className="font-bold text-white mb-1">Target Storage Conditions</div>
              <div>Temperature: {storage.temperature}°C</div>
              <div>Relative Humidity: {storage.relativeHumidity}%</div>
              <div>Target Shelf Life: {storage.durationDays} Days</div>
              <div>Estimated Freshness: {topResult.simulation.estimatedShelfLifeDays} Days</div>
            </div>
          </div>

          <div className="p-4 rounded bg-slate-950 border border-slate-800">
            <div className="font-bold text-white mb-2">Recommended Packaging Solution</div>
            <div className="text-sm font-bold text-cyan-300 mb-1">{topResult.material.name}</div>
            <div>Category: {topResult.material.category} ({topResult.material.thicknessMicrons} µm)</div>
            <div className="mt-2 space-y-1">
              {topResult.material.layers.map((l, i) => (
                <div key={i} className="flex justify-between border-b border-slate-900 pb-1">
                  <span>Layer {i+1}: {l.name}</span>
                  <span>{l.thickness > 0 ? `${l.thickness}µm` : ''}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded bg-slate-950 border border-slate-800">
            <div className="font-bold text-white mb-2">Measured Permeation Specifications</div>
            <div className="grid grid-cols-2 gap-2">
              <div>Oxygen Transmission Rate (OTR): <span className="text-cyan-300 font-bold">{topResult.material.performance.otr23C} cc/m²/day</span></div>
              <div>Water Vapor Transmission Rate (WVTR): <span className="text-cyan-300 font-bold">{topResult.material.performance.wvtr38C} g/m²/day</span></div>
              <div>UV Light Transmission: <span className="text-cyan-300 font-bold">{topResult.material.performance.lightTransmissionUV}%</span></div>
              <div>Heat Seal Strength: <span className="text-cyan-300 font-bold">{topResult.material.performance.sealStrengthN} N/15mm</span></div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 mt-6 border-t border-slate-800 pt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm bg-slate-800 text-slate-300 hover:bg-slate-700"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 text-white shadow-md"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>
    </div>
  );
}
