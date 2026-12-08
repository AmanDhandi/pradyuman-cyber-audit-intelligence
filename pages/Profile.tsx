import React from 'react';
import { User, Shield, Key, Fingerprint, Activity, Bug, Zap } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { Badge } from '../components/ui/Badge';

const ProfilePage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <Card>
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 p-0.5">
              <div className="w-full h-full bg-[#0c121e] rounded-[14px] flex items-center justify-center text-slate-300">
                <User className="w-10 h-10" />
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 p-1 bg-emerald-500 rounded-lg text-white">
              <Shield className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2.5">
              <h2 className="text-lg font-mono font-bold text-white">Senior Security Operator</h2>
              <Badge label="Active" variant="emerald" dot />
            </div>
            <p className="text-xs font-mono text-slate-400">UID: PRAD-772-B12 • Node Enclave Alpha</p>
            <p className="text-[11px] text-slate-500">Authorized for Level-4 live reconnaissance and ISO ratification.</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard label="Total Scans" value="142" icon={Activity} variant="blue" />
        <StatCard label="Threats Neutralized" value="28" icon={Bug} variant="rose" />
        <StatCard label="Audit Volume" value="8.4 GB" icon={Zap} variant="emerald" />
      </div>

      <Card title="Hardware TPM Node Binding" subtitle="Cryptographic enclave isolation status">
        <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/[0.06] mt-2">
          <div className="flex items-center gap-3">
            <Fingerprint className="w-5 h-5 text-blue-400" />
            <div>
              <p className="text-xs font-mono font-medium text-white">TPM 2.0 Hardware Key Linked</p>
              <p className="text-[10px] text-slate-500 font-mono">Fingerprint: 8B42-FF19-TPM-SHA256</p>
            </div>
          </div>
          <Badge label="Enforced" variant="blue" />
        </div>
      </Card>
    </div>
  );
};

export default ProfilePage;
