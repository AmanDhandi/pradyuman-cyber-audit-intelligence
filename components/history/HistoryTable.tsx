import React from 'react';
import { Download, Share2, CheckCircle2 } from 'lucide-react';
import { Badge } from '../ui/Badge';

export interface ArtifactItem {
  id: string;
  type: 'SCANS' | 'LOGS' | 'POLICIES';
  target: string;
  date: string;
  status: string;
  severity: string;
  score: number;
}

interface HistoryTableProps {
  artifacts: ArtifactItem[];
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
}

export const HistoryTable: React.FC<HistoryTableProps> = ({
  artifacts,
  selectedIds,
  onToggleSelect,
}) => {
  return (
    <div className="minimal-card border border-white/[0.08] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-white/[0.06] bg-white/[0.02] text-slate-400">
              <th className="py-3 px-4 w-10">Select</th>
              <th className="py-3 px-4">Artifact ID</th>
              <th className="py-3 px-4">Target / Resource</th>
              <th className="py-3 px-4">Timestamp</th>
              <th className="py-3 px-4">Posture</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {artifacts.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              const isFlagged = item.status === 'Flagged';

              return (
                <tr
                  key={item.id}
                  onClick={() => onToggleSelect(item.id)}
                  className={`hover:bg-white/[0.03] cursor-pointer transition-colors ${
                    isSelected ? 'bg-blue-600/[0.08]' : ''
                  }`}
                >
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-blue-600 border-blue-500' : 'border-slate-700'
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="w-3 h-3 text-white" />}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-white font-medium">{item.id}</td>
                  <td className="py-3 px-4 text-slate-300">{item.target}</td>
                  <td className="py-3 px-4 text-slate-500">{item.date}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <Badge
                        label={item.status}
                        variant={isFlagged ? 'rose' : 'emerald'}
                        dot
                      />
                      <span className="text-slate-400 font-semibold">{item.score}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2 text-slate-400">
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="p-1 hover:text-white transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="p-1 hover:text-white transition-colors"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
