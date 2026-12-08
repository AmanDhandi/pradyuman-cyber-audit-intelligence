import React from 'react';
import { VitalStats } from '../components/dashboard/VitalStats';
import { IntegrityChart } from '../components/dashboard/IntegrityChart';
import { ActionTerminal } from '../components/dashboard/ActionTerminal';
import { CompliancePulse } from '../components/dashboard/CompliancePulse';
import { NeuralLedger } from '../components/dashboard/NeuralLedger';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold font-mono tracking-tight text-white">
          Intelligence Overview
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Real-time posture assessment and telemetry metrics across nodes.
        </p>
      </div>

      <VitalStats />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <IntegrityChart />
        </div>
        <div>
          <ActionTerminal />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <CompliancePulse />
        </div>
        <div className="lg:col-span-2">
          <NeuralLedger />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;