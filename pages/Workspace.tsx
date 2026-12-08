import React, { useState } from 'react';
import { SeatMeter } from '../components/workspace/SeatMeter';
import { UserTable, SubUser } from '../components/workspace/UserTable';
import { InviteModal } from '../components/workspace/InviteModal';

const initialUsers: SubUser[] = [
  { id: 'USR-01', name: 'Kabir Dev', rank: 'Operator', status: 'Active Now', task: 'Web Scrutiny', discoveries: 12 },
  { id: 'USR-02', name: 'Isha Khan', rank: 'Auditor', status: '12m ago', task: 'Policy Forge', discoveries: 4 },
  { id: 'USR-03', name: 'Rohit Verma', rank: 'Operator', status: '2h ago', task: 'Idle', discoveries: 1 },
  { id: 'USR-04', name: 'Aria Bose', rank: 'Operator', status: '8h ago', task: 'Idle', discoveries: 9 },
];

const Workspace: React.FC = () => {
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold font-mono tracking-tight text-white">Cluster Workspace</h1>
          <p className="text-xs text-slate-400 mt-1">Manage team operator nodes and node license allocation.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <SeatMeter onOpenInvite={() => setIsInviteOpen(true)} />
        </div>
        <div className="lg:col-span-8">
          <UserTable users={initialUsers} />
        </div>
      </div>

      <InviteModal isOpen={isInviteOpen} onClose={() => setIsInviteOpen(false)} />
    </div>
  );
};

export default Workspace;