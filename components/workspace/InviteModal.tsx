import React, { useState } from 'react';
import { X, Mail, Loader2, CheckCircle2 } from 'lucide-react';

interface InviteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InviteModal: React.FC<InviteModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'OPERATOR' | 'AUDITOR'>('OPERATOR');
  const [isSending, setIsSending] = useState(false);
  const [isDone, setIsDone] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsDone(true);
      setTimeout(() => {
        setIsDone(false);
        setEmail('');
        onClose();
      }, 1200);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-sm minimal-card bg-[#0e1422] border border-white/[0.1] p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1"
        >
          <X className="w-4 h-4" />
        </button>

        {isDone ? (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mb-2" />
            <h3 className="text-sm font-mono font-bold text-white">Identity Authorized</h3>
            <p className="text-xs text-slate-400 mt-1">Credentials dispatched to {email}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h3 className="text-sm font-mono font-bold text-white">Authorize New Node</h3>
              <p className="text-xs text-slate-400 mt-0.5">Issue cryptographic keys to a team member.</p>
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase text-slate-400">Operator Email</label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operator@nexus.io"
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg py-2 pl-9 pr-3 text-xs font-mono text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex gap-2">
              {(['OPERATOR', 'AUDITOR'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 py-1.5 rounded text-xs font-mono border transition-colors ${
                    role === r ? 'bg-blue-600 text-white border-transparent' : 'border-white/[0.08] text-slate-400'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              {isSending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
              <span>{isSending ? 'Issuing...' : 'Dispatch Authorization'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
