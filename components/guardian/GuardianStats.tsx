import React from 'react';
import { Globe, ShieldAlert, Cpu } from 'lucide-react';
import { StatCard } from '../ui/StatCard';

export const GuardianStats: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <StatCard
        label="Edge Ingress Rate"
        value="2.84M"
        subValue="pkts/min"
        icon={Globe}
        variant="cyan"
      />
      <StatCard
        label="Anomalies Mitigated"
        value="12"
        subValue="Auto-contained"
        icon={ShieldAlert}
        variant="rose"
      />
      <StatCard
        label="Cluster Latency"
        value="1.2ms"
        subValue="P99: 3.4ms"
        icon={Cpu}
        variant="emerald"
      />
    </div>
  );
};
