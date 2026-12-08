import React, { useState } from 'react';
import { ScannerInput } from '../components/scanner/ScannerInput';
import { ScanProgress, scanSteps } from '../components/scanner/ScanProgress';
import { AiSummaryPanel } from '../components/scanner/AiSummaryPanel';
import { FindingCard } from '../components/scanner/FindingCard';
import { Vulnerability } from '../types';

const mockFindings: Vulnerability[] = [
  {
    id: 'PRAD-SQL-01',
    title: 'Time-Based Blind SQL Injection',
    severity: 'Critical',
    owaspMapping: 'A03:2021-Injection',
    isoMapping: 'A.18.1.1-Legal Compliance',
    nistMapping: 'PR.DS-1',
    exploitability: 9,
    impact: 10,
    status: 'Open',
    detectedAt: '2026-03-22 10:44',
    description: 'Login form exhibits a significant execution pause when injecting sleep primitives into parameter streams.',
    remediation: '-- Enforce strictly parameterized SQL queries\nSELECT * FROM operators WHERE node_id = ? AND clearance_key = ?;',
  },
  {
    id: 'PRAD-XSS-04',
    title: 'Reflected Cross-Site Scripting (XSS)',
    severity: 'High',
    owaspMapping: 'A03:2021-Injection',
    isoMapping: 'A.12.6.1-Vulnerability Mgmt',
    nistMapping: 'ID.RA-1',
    exploitability: 8,
    impact: 7,
    status: 'Open',
    detectedAt: '2026-03-22 09:12',
    description: 'Search endpoint reflects raw query string payloads in rendered HTML without DOM sanitization.',
    remediation: '// DOMPurify sanitization block\nimport DOMPurify from "dompurify";\nconst safeContent = DOMPurify.sanitize(inputPayload);',
  },
];

const AuditScanner: React.FC = () => {
  const [target, setTarget] = useState('https://nexus.internal.ai');
  const [mode, setMode] = useState<'web' | 'code'>('web');
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [showReport, setShowReport] = useState(true);

  const handleScan = () => {
    setIsScanning(true);
    setScanStep(0);
    const interval = setInterval(() => {
      setScanStep((prev) => {
        if (prev >= scanSteps.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            setIsScanning(false);
            setShowReport(true);
          }, 600);
          return scanSteps.length - 1;
        }
        return prev + 1;
      });
    }, 800);
  };

  return (
    <div className="space-y-6">
      <ScannerInput
        mode={mode}
        setMode={setMode}
        target={target}
        setTarget={setTarget}
        isScanning={isScanning}
        onScan={handleScan}
      />
      {isScanning && <ScanProgress currentStep={scanStep} />}
      {showReport && (
        <div className="space-y-4">
          <AiSummaryPanel />
          <div className="space-y-3">
            {mockFindings.map((v) => (
              <FindingCard key={v.id} vulnerability={v} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AuditScanner;
