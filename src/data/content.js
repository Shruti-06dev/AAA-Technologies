// Content below is taken from the live site (https://www.aaatechnologies.co.in/).
// Items marked DEMO are illustrative only.

export const company = {
  name: 'AAA Technologies',
  legal: 'AAA Technologies Limited',
  website: 'https://www.aaatechnologies.co.in/',
  description: "India's NSE/BSE-listed firm focused on IT Systems Audit, Cyber Security Audit, IT Governance and Compliance.",
  address: '278-280, F Wing, Solaris 1, Saki Vihar Road, Opp. L&T Gate No.6, Andheri East, Mumbai, Maharashtra 400072',
  phone: '+91 22 2857 3815',
  phoneHref: 'tel:+912228573815',
  email: 'info@aaatechnologies.co.in',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'visibility', label: 'Visibility' },
  { id: 'process', label: 'Process' },
  { id: 'journey', label: 'Journey' },
  { id: 'industries', label: 'Industries' },
  { id: 'awards', label: 'Awards' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
]

// TODO(AAA): confirm these figures with the company. They are used everywhere so the page never contradicts itself.
// Founded 2000 (see journey) => 26 years in 2026, so "25+" and "26" agree.
export const facts = { founded: 2000, yearsPlus: 25, yearsExact: 26, organisations: 635, industries: 12 }

export const hero = {
  pill: 'CERT-In Empanelled Since 2005',
  lead: `We have protected ${facts.organisations}+ organisations across ${facts.industries}+ industries for over ${facts.yearsPlus} years. Listed on NSE and BSE. Certified to ISO 9001:2015, ISO 20000-1:2018, ISO 27001:2022 and CMMI Level 3.`,
}

export const clients = ['sbi', 'bank-of-baroda', 'bank-of-india', 'bank-of-maharashtra', 'union-bank', 'central-bank-of-india', 'canra-bank', 'federal-bank', 'lic', 'nic', 'CCA', 'eesl', 'chips', 'ggem', 'tnega']

export const services = [
  { id: 's1', icon: 'ShieldCheck', title: 'IT Security Audit', desc: 'We examine how well your organisation protects its information. You get a clear picture of weak points and a practical plan to fix them.', areas: ['Firewall Audit', 'Network Audit', 'Operating System Audit', 'Vulnerability Assessment'] },
  { id: 's2', icon: 'FileCheck2', title: 'IT Assurance & Compliance', desc: 'We help your organisation meet the rules set by regulators such as RBI, SEBI, and IRDAI. No last-minute scrambles before an audit.', areas: ['Regulatory Compliance', 'Control Testing', 'Gap Assessment'] },
  { id: 's3', icon: 'Server', title: 'IT Systems Audit', desc: 'We review the controls inside your IT systems to confirm they are reliable, accurate, and secure for day-to-day business use.', areas: ['Database Audit', 'Data Center Audit', 'ERP Audit', 'Operating System Audit'] },
  { id: 's4', icon: 'ScanSearch', title: 'Cyber Security Audit', desc: 'We test your defences the way a real attacker would, then tell you exactly what to fix and how ready you are to respond.', areas: ['Penetration Testing', 'Web Application Audit', 'Mobile Application Security', 'Vulnerability Assessment'] },
  { id: 's5', icon: 'Landmark', title: 'IT Governance', desc: 'We help leadership ensure IT decisions support business goals. We design policies and risk frameworks built on COBIT and ISO standards.', areas: ['Policy Review', 'Risk Framework', 'Control Maturity'] },
  { id: 's6', icon: 'ScrollText', title: 'DPDP Compliance', desc: "We help your organisation align with India's Digital Personal Data Protection obligations through readiness assessments, data mapping, consent management, and DPO services.", areas: ['Gap Assessment', 'Data Protection Impact Assessment', 'Consent Management Framework', 'DPO as a Service', 'Data Processing Agreements', 'Employee Awareness & Training'] },
  { id: 's7', icon: 'Crosshair', title: 'Cyber Security & Forensics', desc: 'We investigate computer-related incidents, gather and preserve digital evidence, and help you respond with confidence.', areas: ['Computer Crime Investigation', 'Evidence Preservation', 'Incident Response', 'Expert Reporting'] },
]

export const stats = [
  { value: facts.yearsPlus, label: 'Years in Business' },
  { value: facts.industries, label: 'Industries Served' },
  { value: facts.organisations, label: 'Organisations Protected' },
]

export const journey = [
  { year: '2000', title: 'Founded', desc: 'AAA Technologies opened its doors in Mumbai as an IT and Cyber Security audit firm.' },
  { year: '2005', title: 'CERT-In Empanelled', desc: "India's national Cyber Security authority approved us to conduct IT security audits." },
  { year: '2009', title: 'Maharashtra IT Award', desc: 'The state government recognised our work in IT audit and information security.' },
  { year: '2015', title: 'ISO Certified', desc: 'We earned dual ISO certification and committed to following global quality standards.' },
  { year: '2020', title: 'IPO', desc: 'We went public on NSE Emerge and were featured in Forbes India.' },
  { year: '2022', title: 'Main Board Listed', desc: 'We moved up to both the NSE and BSE main boards, making us the first in India.' },
  { year: '2023', title: 'CEO Magazine Award', desc: 'Honoured with a Certificate of Excellence in IS Audit and Cyber Security.' },
  { year: '2024', title: "Governor's Award", desc: 'The Governor of Maharashtra recognised our Cyber Security contributions.' },
]

export const industries = [
  { label: 'Banking', icon: 'Landmark' }, { label: 'Government', icon: 'Building2' }, { label: 'Stock Brokers', icon: 'TrendingUp' },
  { label: 'E-Commerce', icon: 'ShoppingCart' }, { label: 'Healthcare', icon: 'HeartPulse' }, { label: 'Retail', icon: 'Store' },
  { label: 'Energy & Power', icon: 'Zap' }, { label: 'Education', icon: 'GraduationCap' }, { label: 'Insurance', icon: 'Umbrella' },
  { label: 'Logistics', icon: 'Truck' }, { label: 'Infrastructure', icon: 'Network' }, { label: 'Defense', icon: 'Shield' },
]

export const testimonials = [
  { text: 'AAA Technologies conducted a thorough IT Security Audit for our bank. Their expertise and methodical approach gave our board complete confidence that our systems are properly protected. Highly recommended.', role: 'Chief Information Security Officer', company: 'Leading Private Sector Bank, India' },
  { text: 'Their Cyber Security Audit helped us find critical gaps in our systems. The action plan they gave us was clear and easy to follow. AAA Technologies is our trusted partner for annual security checks.', role: 'Head of IT Risk', company: 'Government Financial Institution' },
  { text: 'We engaged AAA Technologies for IT Assurance under SEBI mandates. Their domain knowledge of Indian regulatory requirements is unmatched. Delivered on time, exceeded expectations.', role: 'Chief Compliance Officer', company: 'NSE-Listed Corporate, Mumbai' },
]

export const awards = [
  { year: '2022', title: 'ET Change Makers Award', desc: 'Awarded the ET Change Makers Award in Cyber Security by the Economic Times.', img: 'ECT.png' },
  { year: '2022', title: 'CEO Magazine: Excellence', desc: 'Recognised for excellence in IS Audit and Cyber Security by CEO Magazine.', img: '2022.png' },
  { year: '2021', title: 'Business Leader of the Year', desc: 'Honoured as Business Leader of the Year for leadership in Cyber Security.', img: '15.png' },
  { year: '2020', title: 'Most Trusted Company', desc: 'Named Most Trusted Cyber Security Auditing and Consulting firm.', img: 'RC3.png' },
]

export const leaders = [
  { name: 'Mr. Santosh Kumar Pandey', role: 'Whole Time Director', img: 'santosh-kumar-pandey.jpg' },
  { name: 'Mr. Karan Sharma', role: 'Executive Director', img: 'karan-sharma.jpg' },
  { name: 'Ms. Jyoti Torani', role: 'Independent Director', img: 'jyoti-trani.jpg' },
  { name: 'Mr. Ashok Kumar Chordia', role: 'Promoter Non Executive Director', img: 'ashok-kumar-chordia.jpg' },
  { name: 'Mr. Premendra Singh Rajput', role: 'Independent Director', img: 'premendra-singh-rajput.jpg' },
  { name: 'Mr. Prateek Bhansali', role: 'Independent Director', img: 'prateek-bhansali.jpg' },
]

// DEMO: simulated hero console
export const severity = {
  critical: { label: 'Critical' }, high: { label: 'High' }, medium: { label: 'Medium' }, low: { label: 'Low' },
}

// DEMO: threat vector categories shown in the simulated threat map
export const threats = [
  { id: 't1', label: 'Network Vulnerabilities' }, { id: 't2', label: 'Application Security Risks' },
  { id: 't3', label: 'Data Breaches' }, { id: 't4', label: 'Unauthorized Access' },
  { id: 't5', label: 'Infrastructure Misconfigurations' }, { id: 't6', label: 'Identity & Access Risks' },
  { id: 't7', label: 'Compliance Gaps' }, { id: 't8', label: 'Operational Security Risks' },
]

// Facts below are taken from the live site's own copy (https://www.aaatechnologies.co.in/).
export const process = [
  { title: 'Scope', desc: 'Deep-dive discussion with our subject matter experts to agree what is in scope and which regulations apply.' },
  { title: 'Assess', desc: 'Hands-on technical and control testing across your network, applications, data and processes.' },
  { title: 'Report', desc: 'Findings ranked by severity, with a practical fix for each, written for your board and your engineers.' },
  { title: 'Follow up', desc: 'We help you close the gaps and re-verify, so assurance is established and not just documented.' },
]

export const cases = [
  { value: '200+', label: 'Websites audited for a State Government' },
  { value: 'PSB', label: 'Internet Banking audit for a major public sector bank' },
  { value: 'PSU', label: 'Major contract in Oil and Petroleum PSU' },
  { value: 'GoI', label: 'Major contract from Government of India' },
]

export const investorLinks = [
  { label: 'Investor Relations', path: 'investors/relations', icon: 'TrendingUp' },
  { label: 'Board of Directors', path: 'investors/board', icon: 'Building2' },
  { label: 'Committees', path: 'investors/committees', icon: 'ClipboardCheck' },
  { label: 'Investor Grievances', path: 'investors/grievances', icon: 'ScrollText' },
]

// Credentials as stated on the live site's hero copy.
export const credentials = [
  { icon: 'ShieldCheck', label: 'CERT-In Empanelled', sub: 'Since 2005' },
  { icon: 'FileCheck2', label: 'ISO 27001:2022', sub: 'Information security' },
  { icon: 'ClipboardCheck', label: 'ISO 9001:2015', sub: 'Quality management' },
  { icon: 'Settings2', label: 'ISO 20000-1:2018', sub: 'IT service management' },
  { icon: 'Network', label: 'CMMI Level 3', sub: 'Process maturity' },
  { icon: 'Landmark', label: 'NSE & BSE Listed', sub: 'Main boards' },
]

export const sentinelNavLinks = [
  { id: 'infra', label: 'Infrastructure' },
  { id: 'posture', label: 'Live posture' },
  { id: 'services', label: 'Services' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'ai', label: 'AI Assurance' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'process', label: 'Process' },
  { id: 'cases', label: 'Proof' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
]

export const regulatoryCoverage = [
  { label: 'RBI cyber security framework', pct: 91 },
  { label: 'SEBI CSCRF', pct: 88 },
  { label: 'IRDAI information security', pct: 84 },
  { label: 'DPDP Act readiness', pct: 76 },
  { label: 'ISO 27001:2022 controls', pct: 93 },
]

export const awardCategories = {
  'ECT.png': 'Cyber Security',
  '2022.png': 'IS Audit & Cyber Security',
  '15.png': 'Leadership',
  'RC3.png': 'Trust & Reputation',
}
