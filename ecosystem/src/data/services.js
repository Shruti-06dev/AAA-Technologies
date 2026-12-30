// Company and service information taken from https://www.aaatechnologies.co.in/

export const company = {
  name: 'AAA Technologies',
  legal: 'AAA Technologies Limited',
  website: 'https://www.aaatechnologies.co.in/',
  description: "India's NSE and BSE listed firm focused on IT Systems Audit, Cyber Security Audit, IT Governance and Compliance.",
  address: '278-280, F Wing, Solaris 1, Saki Vihar Road, Opp. L&T Gate No.6, Andheri East, Mumbai, Maharashtra 400072',
  phone: '+91 22 2857 3815',
  phoneHref: 'tel:+912228573815',
  email: 'info@aaatechnologies.co.in',
  social: {
    linkedin: 'https://www.linkedin.com/company/aaa-technologies-pvt-ltd-',
    facebook: 'https://www.facebook.com/aaatechnologies',
    instagram: 'https://www.instagram.com/aaatechnologiesltd/',
    x: 'https://x.com/technologiesaaa',
  },
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'company', label: 'Company' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'audit', label: 'Audit & Assurance' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'contact', label: 'Contact' },
]

export const offerings = [
  { id: 'cyber', title: 'Cyber Security Audit', desc: 'We test your defences the way a real attacker would, then tell you exactly what to fix.', domains: ['Penetration Testing', 'Web Application Audit', 'Mobile Application Security', 'Vulnerability Assessment'] },
  { id: 'itsec', title: 'IT Security Audit', desc: 'A clear picture of how well your organisation protects its information, with a practical plan to fix weak points.', domains: ['Firewall Audit', 'Network Audit', 'Operating System Audit', 'Vulnerability Assessment'] },
  { id: 'itsys', title: 'IT Systems Audit', desc: 'A review of the controls inside your IT systems to confirm they are reliable, accurate and secure.', domains: ['Database Audit', 'Data Center Audit', 'ERP Audit', 'Operating System Audit'] },
  { id: 'gov', title: 'IT Governance', desc: 'Policies and risk frameworks that make IT decisions support business goals, built on COBIT and ISO standards.', domains: ['Policy Review', 'Risk Framework', 'Control Maturity'] },
  { id: 'assure', title: 'IT Assurance & Compliance', desc: 'Alignment with the rules of regulators such as RBI, SEBI, IRDAI, UIDAI and NPCI.', domains: ['Regulatory Compliance', 'Control Testing', 'Gap Assessment'] },
  { id: 'infosec', title: 'Information Security Audit', desc: 'An audit of the level of information security in an organisation across technical, physical and administrative controls.', domains: ['Review of IS Controls', 'IS Security Policy', 'ISO 27001 Implementation'] },
  { id: 'dpdp', title: 'DPDP Compliance', desc: "End-to-end services to meet India's Digital Personal Data Protection obligations.", domains: ['Gap Assessment', 'Data Protection Impact Assessment', 'Consent Management Framework', 'DPO as a Service'] },
]

export const auditDomains = [
  'Network Security Audit', 'Firewall Audit', 'Database Audit', 'Operating System Audit', 'Data Center Audit',
  'ERP Audit', 'Web Application Audit', 'Vulnerability Assessment', 'Penetration Testing', 'Mobile Application Security',
]

export const lifecycle = [
  { id: 'discover', label: 'Discover', desc: 'Define scope, inventory assets and agree applicable regulations.', focus: 'Assessment scope' },
  { id: 'assess', label: 'Assess', desc: 'Evaluate security controls across network, systems and applications.', focus: 'Control evaluation' },
  { id: 'identify', label: 'Identify', desc: 'Record weaknesses and classify each by severity and exposure.', focus: 'Risk classification' },
  { id: 'validate', label: 'Validate', desc: 'Confirm findings by testing, removing false positives.', focus: 'Vulnerability findings' },
  { id: 'report', label: 'Report', desc: 'Map results to compliance requirements for board and engineers.', focus: 'Compliance mapping' },
  { id: 'improve', label: 'Improve', desc: 'Agree remediation, then re-test to confirm closure.', focus: 'Remediation plan' },
]

export const processStages = [
  { n: '01', short: 'Discovery', title: 'Discovery', desc: 'A deep-dive discussion with our subject matter experts to agree scope, systems and the regulations that apply.', output: 'Agreed scope and asset inventory' },
  { n: '02', short: 'Infrastructure', title: 'Infrastructure Assessment', desc: 'Hands-on review of the network, servers, databases and applications that make up the estate.', output: 'Technical assessment data' },
  { n: '03', short: 'Control Evaluation', title: 'Security Control Evaluation', desc: 'Controls are tested against policy, standards and regulatory expectations rather than assumed.', output: 'Control test results' },
  { n: '04', short: 'Risk Identification', title: 'Risk Identification', desc: 'Findings are validated, rated by severity and tied to the business impact they could cause.', output: 'Risk-ranked findings' },
  { n: '05', short: 'Audit Reporting', title: 'Audit Reporting', desc: 'A structured report written for both the board and the engineers who must act on it.', output: 'Audit report and compliance map' },
  { n: '06', short: 'Improvement', title: 'Recommendations & Improvement', desc: 'Practical remediation guidance, followed by re-verification so assurance is established, not just documented.', output: 'Remediation plan and re-test' },
]

// Verified from the official website
export const credentials = [
  { k: 'Empanelment', v: 'CERT-In empanelled since 2005', d: "India's national Cyber Security authority approved AAA Technologies to conduct IT security audits." },
  { k: 'Certification', v: 'ISO 27001:2022', d: 'Information security management.' },
  { k: 'Certification', v: 'ISO 9001:2015', d: 'Quality management.' },
  { k: 'Certification', v: 'ISO 20000-1:2018', d: 'IT service management.' },
  { k: 'Maturity', v: 'CMMI Level 5', d: 'Process maturity appraisal.' },
  { k: 'Listing', v: 'NSE and BSE main boards', d: 'Trading on both exchanges since 28 November 2022.' },
]

export const engagements = [
  'Audited 200+ websites for a State Government',
  'Audited Internet Banking for a major PSB in India',
  'Audited one of the largest Municipal Corporations in India',
  'Major contract in Oil and Petroleum PSU',
  'Major contract from Government of India',
]

export const regulators = ['RBI', 'SEBI', 'IRDAI', 'UIDAI', 'NPCI', 'MeitY', 'CERT-In']

export const clients = ['sbi', 'bank-of-baroda', 'bank-of-india', 'bank-of-maharashtra', 'union-bank', 'central-bank-of-india', 'canra-bank', 'federal-bank', 'lic', 'nic', 'CCA', 'eesl', 'chips', 'ggem', 'tnega']

export const industries = [
  { label: 'Banking & Financial Services', icon: 'Landmark', note: 'Internet and core banking audit against RBI expectations.' },
  { label: 'Government', icon: 'Building2', note: 'Websites, applications and data centers for public bodies.' },
  { label: 'Financial Markets', icon: 'TrendingUp', note: 'Assurance for stock brokers and market intermediaries.' },
  { label: 'Insurance', icon: 'Umbrella', note: 'Information security aligned to IRDAI requirements.' },
  { label: 'Healthcare', icon: 'HeartPulse', note: 'Protection of sensitive patient and operational data.' },
  { label: 'E-Commerce', icon: 'ShoppingCart', note: 'Application and payment-path security review.' },
  { label: 'Energy & Infrastructure', icon: 'Zap', note: 'Assurance for power, oil and critical infrastructure estates.' },
  { label: 'Education', icon: 'GraduationCap', note: 'Security audit for institutions and their platforms.' },
  { label: 'Retail', icon: 'Store', note: 'Store, e-commerce and back-office systems assurance.' },
  { label: 'Logistics', icon: 'Truck', note: 'Security review of tracking, ERP and partner integrations.' },
]
