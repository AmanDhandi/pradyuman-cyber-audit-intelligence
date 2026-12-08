import React, { useRef } from 'react';
import { Globe, UploadCloud, Zap } from 'lucide-react';
import { Card } from '../ui/Card';

interface ScannerInputProps {
  mode: 'web' | 'code';
  setMode: (m: 'web' | 'code') => void;
  target: string;
  setTarget: (t: string) => void;
  isScanning: boolean;
  onScan: () => void;
}

export const ScannerInput: React.FC<ScannerInputProps> = ({
  mode,
  setMode,
  target,
  setTarget,
  isScanning,
  onScan,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFolderUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setTarget(`${files.length} project source files selected`);
      onScan();
    }
  };

  return (
    <Card
      title="Neural Vulnerability Scanner"
      subtitle="Input live endpoint URL or inspect repository source code"
      headerAction={
        <div className="flex bg-white/[0.04] p-1 rounded-lg border border-white/[0.08]">
          <button
            onClick={() => setMode('web')}
            className={`px-3 py-1 rounded text-xs font-mono transition-colors ${
              mode === 'web' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-white'
            }`}
          >
            Live URL
          </button>
          <button
            onClick={() => setMode('code')}
            className={`px-3 py-1 rounded text-xs font-mono transition-colors ${
              mode === 'code' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-white'
            }`}
          >
            Source Code
          </button>
        </div>
      }
    >
      {mode === 'web' ? (
        <div className="flex flex-col sm:flex-row gap-3 mt-2">
          <div className="relative flex-1">
            <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="https://api.nexus.internal"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg py-2.5 pl-10 pr-4 text-xs font-mono text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <button
            onClick={onScan}
            disabled={isScanning || !target}
            className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-xs font-mono font-medium flex items-center justify-center gap-2 transition-colors shrink-0"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>{isScanning ? 'Auditing...' : 'Start Scan'}</span>
          </button>
        </div>
      ) : (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="mt-2 border border-dashed border-white/[0.1] hover:border-blue-500/50 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-blue-500/[0.02] transition-colors"
        >
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            onChange={handleFolderUpload}
            multiple
          />
          <UploadCloud className="w-8 h-8 text-blue-400 mb-2" />
          <p className="text-xs font-mono text-slate-300 font-medium">Select source directory</p>
          <p className="text-[11px] text-slate-500 mt-1">Parses hardcoded secrets, dependencies & injections</p>
        </div>
      )}
    </Card>
  );
};
