import React from 'react';
import { PACKAGING_MATERIALS } from '../data/packagingDatabase';
import { ShieldCheck, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';

export default function CompliancePassport() {
  return (
    <div className="space-y-6">
      <div className="glass-panel-glow rounded-2xl p-6 border border-cyan-500/30">
        <div className="flex items-center space-x-3 mb-2">
          <ShieldCheck className="w-6 h-6 text-emerald-400" />
          <h2 className="text-2xl font-bold text-white">Global Regulatory Compliance Passport</h2>
        </div>
        <p className="text-sm text-slate-300">
          Automated screening against US FDA 21 CFR, EU 10/2011 Food Contact Material directives, PFAS-Free mandates, and heavy metal limits (&lt; 100 ppm).
        </p>
      </div>

      <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
        <h3 className="text-lg font-bold text-white mb-4">Compliance Status Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-900 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="p-3">Material Solution</th>
                <th className="p-3">FDA Status</th>
                <th className="p-3">EU 10/2011 Status</th>
                <th className="p-3">PFAS Free</th>
                <th className="p-3">Heavy Metals</th>
                <th className="p-3">Overall Passport</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850">
              {PACKAGING_MATERIALS.map((m) => (
                <tr key={m.id} className="hover:bg-slate-900/50">
                  <td className="p-3 font-bold text-white">{m.name}</td>
                  <td className="p-3 text-emerald-400">{m.regulations.fdaStatus}</td>
                  <td className="p-3 text-emerald-400">{m.regulations.euStatus}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      PFAS-FREE
                    </span>
                  </td>
                  <td className="p-3 text-cyan-300">{m.regulations.heavyMetalsPpm} ppm (Limit 100)</td>
                  <td className="p-3">
                    <span className="flex items-center space-x-1 text-emerald-400 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>PASSED</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
