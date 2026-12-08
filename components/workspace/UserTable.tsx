import React from 'react';
import { User, Trash2 } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';

export interface SubUser {
  id: string;
  name: string;
  rank: string;
  status: string;
  task: string;
  discoveries: number;
}

interface UserTableProps {
  users: SubUser[];
}

export const UserTable: React.FC<UserTableProps> = ({ users }) => {
  return (
    <Card title="Authorized Operators" subtitle="Active identities connected to this cluster">
      <div className="overflow-x-auto mt-2">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-white/[0.06] text-slate-500">
              <th className="py-2.5 px-3">Identity</th>
              <th className="py-2.5 px-3">Assignment</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3">Findings</th>
              <th className="py-2.5 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-white/[0.02]">
                <td className="py-2.5 px-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-slate-400">
                      <User className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{u.name}</p>
                      <p className="text-[10px] text-slate-500 uppercase">{u.rank}</p>
                    </div>
                  </div>
                </td>
                <td className="py-2.5 px-3 text-slate-300">{u.task}</td>
                <td className="py-2.5 px-3">
                  <Badge
                    label={u.status}
                    variant={u.status === 'Active Now' ? 'emerald' : 'slate'}
                    dot
                  />
                </td>
                <td className="py-2.5 px-3 text-slate-300">{u.discoveries} items</td>
                <td className="py-2.5 px-3 text-right">
                  <button className="text-slate-500 hover:text-rose-400 transition-colors p-1">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};
