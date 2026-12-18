// IMPORTANT: the official AAA Technologies website does not list named software products.
// This file therefore describes the audit CAPABILITIES the company delivers as services.
// The "interfaces" drawn from this data are illustrative previews, not shipped products.

export const capabilities = [
  {
    id: 'vapt',
    name: 'Vulnerability Assessment & Penetration Testing',
    purpose: 'Find and prove exploitable weaknesses before an attacker does.',
    desc: 'Structured testing of networks, web applications and mobile applications, with findings validated and rated by severity.',
    features: ['Web and mobile application testing', 'Network and infrastructure testing', 'Validated findings with remediation steps'],
    accent: '#00D5FF',
    preview: 'findings',
  },
  {
    id: 'network',
    name: 'Firewall & Network Audit',
    purpose: 'Confirm that the perimeter and internal segmentation do what the policy says.',
    desc: 'Review of firewall rule bases, network architecture and detection and prevention systems.',
    features: ['Firewall rule-base review', 'Network architecture review', 'IDS/IPS and VPN assessment'],
    accent: '#3978FF',
    preview: 'rules',
  },
  {
    id: 'compliance',
    name: 'Compliance & Governance Review',
    purpose: 'Map controls to what regulators and standards require.',
    desc: 'Gap assessment and control testing against RBI, SEBI, IRDAI, UIDAI and NPCI requirements and ISO and COBIT frameworks.',
    features: ['Regulatory gap assessment', 'Control testing', 'Policy and framework review'],
    accent: '#8B7BFF',
    preview: 'matrix',
  },
  {
    id: 'dpdp',
    name: 'DPDP Readiness & Data Protection',
    purpose: "Prepare for India's Digital Personal Data Protection obligations.",
    desc: 'Gap assessment, data protection impact assessment, consent management framework and DPO as a service.',
    features: ['Gap assessment and roadmap', 'Data protection impact assessment', 'Consent and processor agreements'],
    accent: '#35E0A1',
    preview: 'data',
  },
]
