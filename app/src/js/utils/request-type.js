import React from 'react';

const TITLES = {
  DAR: 'Data Accession Request',
  DPR: 'Data Publication Request',
  SET: 'SET'
};

// DAAC workflows a publication request moves onto after assignment.
// Their names do not contain "publication".
const PUBLICATION_WORKFLOW_NAMES = new Set([
  'ghrc default workflow',
  'ornl default workflow',
  'ornl test workflow',
  'asdc default workflow (darkhorse)',
  'ges disc community workflow',
  'ges disc push workflow',
  'po daac default workflow',
  'referrer close'
]);

export function requestTypeFromWorkflow (workflowName) {
  const name = String(workflowName || '').trim().toLowerCase();
  if (!name) return '';
  if (name.includes('accession')) return 'DAR';
  if (name.includes('publication')) return 'DPR';
  if (/\bset\b/.test(name)) return 'SET';
  if (PUBLICATION_WORKFLOW_NAMES.has(name)) return 'DPR';
  return '';
}

export function requestTypeFromRow (row) {
  if (!row) return '';
  return requestTypeFromWorkflow(row.workflow_name || row.workflow?.name || row.workflow?.long_name);
}

export function RequestTypeTag ({ workflowName, workflow }) {
  const code = requestTypeFromWorkflow(workflowName || workflow?.name || workflow?.long_name);
  if (!code) return null;
  return (
    <span className={`request-type request-type--${code.toLowerCase()}`} title={TITLES[code]}>
      {code}
    </span>
  );
}

export const requestTypeFilterOptions = [
  { value: 'DAR', label: 'Data Accession Request (DAR)' },
  { value: 'DPR', label: 'Data Publication Request (DPR)' }
];

export function requestTypeOptionLabel (option, { context }) {
  return context === 'menu' ? option.label : option.value;
}
