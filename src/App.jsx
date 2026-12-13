import React, { useState } from 'react';
import Header from './components/Header';
import PipelineFlowchart from './components/PipelineFlowchart';
import PipelineStepWizard from './components/PipelineStepWizard';
import InteractiveSimulator from './components/InteractiveSimulator';
import PackagingDatabaseExplorer from './components/PackagingDatabaseExplorer';
import CompliancePassport from './components/CompliancePassport';
import ReportExportModal from './components/ReportExportModal';
import { COMMODITY_DATABASE } from './data/commodities';
import { rankPackagingSolutions } from './engine/physicsModel';

export default function App() {
  const [activeTab, setActiveTab] = useState('pipeline');
  const [currentStep, setStep] = useState(1);
  const [isReportOpen, setIsReportOpen] = useState(false);

  const defaultCommodity = COMMODITY_DATABASE[0];
  const defaultStorage = defaultCommodity.defaultStorage;
  const topResult = rankPackagingSolutions(defaultCommodity, defaultStorage)[0];

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col font-sans">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {activeTab === 'pipeline' && (
          <>
            <PipelineFlowchart currentStep={currentStep} setStep={setStep} />
            <PipelineStepWizard
              currentStep={currentStep}
              setStep={setStep}
              onOpenReport={() => setIsReportOpen(true)}
            />
          </>
        )}

        {activeTab === 'simulator' && <InteractiveSimulator />}

        {activeTab === 'database' && <PackagingDatabaseExplorer />}

        {activeTab === 'compliance' && <CompliancePassport />}
      </main>

      <ReportExportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        topResult={topResult}
        commodity={defaultCommodity}
        storage={defaultStorage}
      />

      <footer className="border-t border-slate-800/80 bg-[#060910] py-6 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div>PackScientist AI — Scientific Food Packaging Recommendation System</div>
          <div>Strictly adhering to OTR / WVTR / MAP Arrhenius Kinetic Equations & FDA / EU Compliance</div>
        </div>
      </footer>
    </div>
  );
}
