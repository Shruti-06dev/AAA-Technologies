// Content for the /sentinel page, taken from:
//  - the main site (http://localhost:5173): header, dropdown pages, hero, USPs, services
//  - AAA-Technologies-Portal.html: Expertise, AI Assurance and Engagement Models
import { services } from './content'
import { products } from './products'

// The main site lists 6 services (no "Cyber Security & Forensics" tile).
export const sentinelServices = services.slice(0, 6)

export const utilityBar = {
  address: '278-280, F Wing, Solaris 1, Saki Vihar Road, Opp. L&T Gate No.6, Powai, Andheri East, Mumbai 400 072, INDIA',
  mapHref: 'https://goo.gl/maps/PwcBgjC3kywUGtvv7',
  phone: '+91 22 2857 3815 / 16',
  phoneHref: 'tel:+912228573815',
  email: 'info@aaatechnologies.co.in',
}

export const headerActions = {
  primary: { label: 'Get Consultation', page: 'contact' },
}

// Verified updates shown in the slim homepage scrolling ticker (components/NewsTicker.jsx).
export const latestUpdates = [
  { tag: 'New', prefix: 'Empanelled with ', highlight: 'NICSI', suffix: ' as a security-audit vendor (2026–2029)', page: 'expertise/vapt' },
  { tag: 'Update', prefix: 'Appraised at ', highlight: 'CMMI Level 5', suffix: ' for process maturity', page: 'about/overview' },
  { tag: 'Report', prefix: 'Investor Relations — ', highlight: 'FY 2025–26', suffix: ' disclosures and reports available', page: 'investors/relations' },
  { tag: 'Focus', prefix: 'End-to-end readiness for India’s ', highlight: 'DPDP Act, 2023', suffix: '', page: 'products/dpdp-tool' },
  { tag: 'Credential', prefix: '', highlight: 'CERT-In empanelled', suffix: ' since 2005 · Listed on NSE & BSE', page: 'about/overview' },
]

// Menu items open an inner page ({ page }: /<page>) or jump to a section of the landing page ({ section }).
export const serviceSlugs = ['it-security-audit', 'it-assurance-compliance', 'it-systems-audit', 'cyber-security-audit', 'it-governance', 'dpdp-compliance']
export const sentinelMenu = [
  {
    key: 'about', label: 'About Us', page: 'about/overview',
    items: [
      { label: 'Overview', page: 'about/overview' },
      { label: 'Vision & Mission', page: 'about/vision-mission' },
      { label: 'Our Milestones', page: 'about/milestone' },
      { label: 'Awards & Achievements', page: 'about/awards-achievements' },
      { label: 'Our Management', page: 'about/management' },
      { label: 'Gallery & Events', page: 'about/gallery-events' },
    ],
  },
  {
    key: 'services', label: 'Services', page: 'services',
    items: sentinelServices.map((s, i) => ({ label: s.title, page: `services/${serviceSlugs[i]}` })),
  },
  { key: 'expertise', label: 'Expertise', page: 'expertise', prefix: 'expertise' },
  // AI ASSURANCE HEADER LINK: temporarily hidden. The /ai-assurance pages still work.
  // { key: 'ai', label: 'AI Assurance', page: 'ai-assurance', prefix: 'ai-assurance' },
  { key: 'engagement', label: 'Engagement', page: 'engagement', prefix: 'engagement' },
  { key: 'products', label: 'AI Products', items: products.map((p) => ({ label: p.name, page: `products/${p.slug}` })) },
  {
    key: 'investor', label: 'Investor', page: 'investors/relations',
    items: [
      { label: 'Investor Relations', page: 'investors/relations' },
      { label: 'Board of Directors', page: 'investors/board' },
      { label: 'Committees of the Board', page: 'investors/committees' },
      { label: 'Investor Grievances', page: 'investors/grievances' },
    ],
  },
  {
    key: 'resources', label: 'Resources', page: 'blog', prefix: 'blog',
    items: [
      { label: 'Blog', page: 'blog' },
      { label: 'Events & Gallery', page: 'about/gallery-events' },
    ],
  },
  { key: 'careers', label: 'Careers', page: 'careers' },
  { key: 'contact', label: 'Contact Us', page: 'contact' },
]

// Hero + credential strip copy from the main site's hero and USP blocks (plus NICSI and CMMI from the portal).
export const sentinelHero = {
  tagline: "A stock-exchange-listed company focused entirely on IT and Cyber Security Audit, serving organisations globally.",
  primaryCta: 'Request a Free Assessment',
  secondaryCta: 'See All Services',
}

export const sentinelCredentials = [
  { icon: 'ShieldCheck', label: 'CERT-In Empanelled', sub: 'Approved since 2005, renewed yearly' },
  { icon: 'Landmark', label: 'NSE & BSE Listed', sub: 'Main boards since 28 Nov 2022' },
  { icon: 'FileCheck2', label: 'ISO 27001 Certified', sub: 'ISO 9001:2015 · 27001:2022' },
  { icon: 'Users', label: 'Our Expertise', sub: '1,000+ years of team experience' },
  { icon: 'ClipboardCheck', label: 'NICSI Empanelled', sub: 'Security-audit vendor, 2026–2029' },
  { icon: 'Network', label: 'CMMI Level 5', sub: 'ISO 20000-1 · process maturity' },
]

export const expertise = [
  {
    id: 'vapt', label: 'VAPT', cta: 'Scope a VAPT engagement', kicker: 'Vulnerability Assessment & Penetration Testing',
    title: 'We test your defences the way a real attacker would',
    intro: 'Manual-first testing by certified testers, supported by AI-assisted discovery. This is the same depth that NICSI empanels us for across central and state government applications. Every finding is verified, scored and retested until closure.',
    stds: ['CERT-In Guidelines', 'OWASP Top 10 / ASVS', 'OWASP MASVS', 'OWASP API Top 10', 'PTES', 'NIST SP 800-115', 'CVSS'],
    dels: ['Executive summary for the board', 'Risk-rated findings with proof of concept', 'Clear remediation plan', 'Retest report and compliance certificate'],
    items: [['Web Application VAPT', 'Black, grey and white-box testing, including business logic flaws.'], ['Mobile Application Security', 'Android and iOS: storage, transport, tampering and reverse engineering.'], ['API Security Testing', 'REST, GraphQL and SOAP: broken auth, BOLA and injection.'], ['Network & Infrastructure', 'Internal and external testing of servers, firewalls, routers and AD.'], ['Static Code Analysis', 'SAST plus manual secure code review.'], ['Cloud Security Review', 'AWS, Azure, GCP and MeitY cloud configurations.'], ['Firewall & IDS Audit', 'Rule-base review and intrusion detection effectiveness.'], ['Infrastructure Review', 'Hardening and configuration review against CIS benchmarks.']],
    steps: [['Scoping', 'Assets, rules of engagement and test windows.'], ['Reconnaissance', 'Attack surface mapped with OSINT and AI discovery.'], ['Exploitation', 'Manual testing confirms real risk.'], ['Reporting', 'Prioritised findings with fixes.'], ['Retest & Certify', 'Closure verified, certificate issued.']],
  },
  {
    id: 'forensic', label: 'Forensic Audit & IR', cta: 'Engage our forensic team', kicker: 'Forensic Audit & Incident Response',
    title: 'Uncover what happened, contain it, and stand up to scrutiny',
    intro: 'Forensic investigations into breaches, fraud and manipulated digital evidence, now including deepfake analysis. We preserve evidence with a documented chain of custody and help you meet CERT-In’s incident reporting obligations.',
    stds: ['CERT-In Incident Reporting', 'ISO/IEC 27037', 'NIST SP 800-61', 'Chain of Custody', 'BSA Sec. 63'],
    dels: ['Incident timeline and root cause', 'Evidence-backed forensic report', 'IOCs and containment plan', 'Support for legal and regulatory proceedings'],
    items: [['Incident Response', 'Rapid triage and containment of active incidents.'], ['Deepfake Analysis', 'Detection of manipulated audio, video and images.'], ['Disk & Memory Forensics', 'Forensic imaging and analysis of endpoints and servers.'], ['Mobile Device Forensics', 'Data extraction and analysis from phones.'], ['Network & Log Forensics', 'SIEM, firewall and packet analysis to trace intrusions.'], ['Malware Analysis', 'Static and dynamic analysis of malicious samples.'], ['Fraud Investigation', 'Financial, insider and BEC fraud investigations.'], ['Ransomware Response', 'Scoping, recovery support and lessons learned.']],
    steps: [['Triage', 'Scope and severity assessed fast.'], ['Contain', 'Spread stopped, access cut off.'], ['Preserve', 'Evidence imaged with chain of custody.'], ['Analyse', 'Root cause, timeline and impact.'], ['Report & Recover', 'Findings filed, systems restored.']],
  },
  {
    id: 'red', label: 'Red Teaming', cta: 'Plan a red team exercise', kicker: 'Adversary Simulation',
    title: 'Test your people, processes and technology against a real adversary',
    intro: 'Goal-driven attack simulations that go beyond a VAPT. We emulate the threat actors who target banks, regulators and governments worldwide, then work with your SOC to close detection and response gaps.',
    stds: ['MITRE ATT&CK', 'Cyber Kill Chain', 'TIBER-style threat intel', 'NIST CSF'],
    dels: ['Attack narrative and kill-chain map', 'ATT&CK-mapped detection gaps', 'Blue team improvement roadmap', 'Board-level debrief'],
    items: [['Full-Scope Red Team', 'Covert, multi-week campaign against crown-jewel objectives.'], ['Assumed Breach', 'Starts from an insider foothold to test internal detection.'], ['Phishing Simulation', 'Email, voice and SMS campaigns with awareness metrics.'], ['Social Engineering', 'Pretexting and on-site impersonation tests.'], ['Active Directory Attacks', 'Privilege escalation and lateral movement paths.'], ['Purple Teaming', 'Joint attack-and-detect sessions with your SOC.'], ['Ransomware Simulation', 'Safe emulation of ransomware TTPs.'], ['Cyber Crisis Tabletop', 'Scenario drills for leadership and crisis teams.']],
    steps: [['Threat Intel', 'Profile the adversaries targeting you.'], ['Initial Access', 'Phishing, exploits or physical entry.'], ['Escalate & Move', 'Privilege escalation, lateral movement.'], ['Objectives', 'Reach agreed crown-jewel targets.'], ['Debrief & Purple', 'Replay the attack with your blue team.']],
  },
  {
    id: 'grc', label: 'GRC & Compliance', cta: 'Book a compliance gap assessment', kicker: 'Governance, Risk & Compliance',
    title: 'Meet every regulator, with no last-minute scramble before the audit',
    intro: 'IT assurance, systems audit and governance for organisations regulated by RBI, SEBI, IRDAI and MeitY. We design policies and risk frameworks built on COBIT and ISO, and keep you audit-ready all year.',
    stds: ['RBI Directions', 'SEBI CSCRF', 'IRDAI Guidelines', 'DPDP Act 2023', 'ISO 27001:2022', 'COBIT', 'ISO 22301'],
    dels: ['Gap assessment and risk register', 'Policies, procedures and frameworks', 'Regulatory audit reports', 'Remediation tracking to closure'],
    items: [['IT Systems Audit', 'Controls review for reliability, accuracy and security.'], ['IT Assurance & Compliance', 'RBI, SEBI and IRDAI mandated audits.'], ['IT Governance', 'Aligning IT with business goals through COBIT and ISO.'], ['IT Security Audit', 'How well you protect information, plus a practical fix plan.'], ['DPDP Compliance', 'Data mapping, consent management, DPIAs and DPO services.'], ['ISO 27001 Implementation', 'ISMS design through to certification readiness.'], ['Risk Management & Mitigation', 'Enterprise and third-party risk, with treatment plans.'], ['Business Continuity', 'BIA, BCP/DR planning and testing.']],
    steps: [['Gap Assessment', 'Current state against the framework.'], ['Risk Assessment', 'Risks identified and prioritised.'], ['Implement', 'Policies, controls and training.'], ['Audit', 'Independent review and reporting.'], ['Sustain', 'Continuous monitoring and assurance.']],
  },
]

export const aiHeading = {
  eyebrow: 'AI Assurance',
  title: 'Cyber security through AI.',
  sub: 'Every audit ends with a list of gaps, but clients want the gaps closed. We are extending from audit into remediation and continuous monitoring, with AI doing the heavy lifting and certified experts making the calls.',
}

export const aiSteps = [
  { n: '01 · FIND', title: 'AI-driven discovery', desc: 'AI maps assets, scans configurations and code, and ranks risks by business impact. Auditors validate every finding, so you get no false alarms in your report.', color: '#e2262b' },
  { n: '02 · FIX', title: 'Guided remediation', desc: 'We work alongside your teams to close gaps: patches, configuration changes and policy updates, each one retested and verified.', color: '#5240e0' },
  { n: '03 · WATCH', title: 'Continuous monitoring', desc: 'AI watches for new vulnerabilities and drift between audits, with periodic expert review so assurance never lapses.', color: '#008253' },
]

export const aiServices = [
  { slug: 'ai-driven-cyber-security-audit', related: 'vapt', title: 'AI-Driven Cyber Security Audit', desc: 'Faster, deeper audits that cover more assets in less time.', points: ['Automated asset and control discovery', 'AI risk scoring, with expert validation', 'Regulator-ready reporting'] },
  { slug: 'forensic-audit-deepfake-analysis', related: 'forensic', title: 'Forensic Audit & Deepfake Analysis', desc: 'Investigations for the age of synthetic media.', points: ['Breach and fraud investigation', 'Detection of manipulated audio, video and images', 'Evidence handling with chain of custody'] },
  { slug: 'dpdp-act-compliance', related: 'grc', title: 'DPDP Act Compliance', desc: "India's Digital Personal Data Protection obligations, made practical.", points: ['Readiness assessment and data mapping', 'Consent management and notices', 'DPIAs and DPO-as-a-service'] },
  { slug: 'annual-ai-led-cyber-assurance', related: 'grc', title: 'Annual AI-Led Cyber Assurance', desc: 'One programme for the whole year.', points: ['Continuous monitoring by AI', 'Periodic human review and audits', 'Remediation support until closure'] },
]

export const engagementModels = [
  { slug: 'project-based', title: 'Project-Based Delivery', desc: 'A fixed scope, timeline and set of deliverables, for audits, VAPT cycles, forensic investigations and compliance programmes.', points: ['Defined milestones and SLAs', 'Certified audit reports and retesting', 'Suited to tenders, GeM, NICSI and RFPs'] },
  { slug: 'manpower-deployment', title: 'Manpower / Resource Deployment', desc: 'Certified auditors, pen testers and security analysts deployed on-site or remotely, as an extension of your team.', points: ['CISA, CISSP, CEH, ISO lead auditors', 'Background-verified professionals', 'Flexible monthly or annual contracts'], featured: true },
  { slug: 'annual-assurance', title: 'Annual Cyber Assurance', desc: 'One annual programme: audit, remediation support and AI-led continuous monitoring with periodic expert review.', points: ['Find, fix and keep watching', 'Year-round regulator readiness', 'A single point of accountability'] },
]

export const engagementCompare = {
  cols: ['Project-Based', 'Manpower Deployment', 'Annual Assurance'],
  rows: [
    ['Best for', 'Mandated audits, one-off VAPT, certification', 'Ongoing security operations and audit teams', 'Organisations wanting year-round coverage'],
    ['Pricing', 'Fixed fee per scope', 'Per resource, monthly or annual', 'Single annual fee'],
    ['Duration', 'Weeks to months', '3 months to multi-year', '12 months, renewable'],
    ['Location', 'On-site and remote', 'Your premises or remote', 'Remote monitoring plus on-site reviews'],
    ['Procurement', 'Tender, GeM, NICSI, RFP, PO', 'Tender, GeM, rate contract', 'Contract or PO'],
    ['Outputs', 'Audit report, retest certificate', 'Daily operations, MIS reports', 'Dashboards, quarterly reports, audits'],
  ],
}

export const engagementStart = [
  ['Discovery call', 'Understand your environment and regulators.'],
  ['Scope & proposal', 'Model, effort, timeline and price.'],
  ['Agreement', 'NDA, PO or contract signed.'],
  ['Team onboarding', 'Certified team assigned and briefed.'],
  ['Kickoff', 'Work begins with agreed SLAs.'],
]

// Service pages: overview, scope, audience and deliverables from the portal HTML; the longer prose and lists come from
// sentinelPages2.json (extracted from the main site's service pages).
export const serviceDetails = {
  'it-security-audit': { related: 'grc', img: '/images/it-security-914.jpg', o: 'A thorough examination of how your organisation protects its information assets, across people, process and technology. You get a clear picture of weak points and a prioritised, practical plan to fix them.', scope: ['Information security policy and procedure review', 'Access control and identity management', 'Network, server and database security', 'Physical and environmental security', 'Incident management and logging'], who: ['Banks, NBFCs and co-operative banks', 'Government departments and PSUs', 'Listed companies and their boards'], del: ['Audit report with risk ratings', 'Management action plan', 'Compliance certificate on closure'] },
  'it-assurance-compliance': { related: 'grc', img: '/images/it-assurance-hero.png', o: 'Independent assurance that your IT meets the rules set by regulators such as RBI, SEBI and IRDAI, so there are no last-minute scrambles before a regulatory audit.', scope: ['RBI IT and cyber security directions', 'SEBI CSCRF and system audits for brokers and intermediaries', 'IRDAI information and cyber security guidelines', 'Stock exchange and depository audits', 'Compliance gap remediation tracking'], who: ['Banks, NBFCs and payment entities', 'Stock brokers, depository participants and AMCs', 'Insurers and intermediaries'], del: ['Regulator-format audit report', 'Compliance gap register', 'Board-level summary'] },
  'it-systems-audit': { related: 'grc', img: '/images/system-audit-official.png', o: 'A review of the controls inside your IT systems to confirm they are reliable, accurate and secure for day-to-day business, covering applications, databases, operating systems and data centres.', scope: ['Application and core banking system audit', 'Database and operating system audit', 'Data centre and DR site audit', 'Change, backup and BCP controls', 'Outsourcing and vendor controls'], who: ['Organisations running critical business systems', 'Statutory and internal auditors', 'Data centre operators'], del: ['Control-wise audit findings', 'Risk and impact assessment', 'Action plan with owners'] },
  'cyber-security-audit': { related: 'vapt', img: '/images/cyber-overview-hero.png', o: "An assessment of your organisation's cyber security posture against CERT-In guidelines and sector regulations. We test your defences the way an attacker would, measure how ready you are to respond, and tell you exactly what to fix.", scope: ['CERT-In compliant cyber security audit', 'Perimeter, firewall and IDS/IPS review', 'Security operations and incident readiness', 'Cyber crisis management plan review', 'Regulatory cyber audits (RBI, SEBI, IRDAI)'], who: ['Critical information infrastructure', 'Regulated financial entities', 'Government websites and applications'], del: ['CERT-In format audit report', 'Risk-rated findings and fixes', 'Retest and closure certificate'] },
  'it-governance': { related: 'grc', img: '/images/it-governance-hero.png', o: 'We help leadership make sure IT decisions support business goals, with policies, governance structures and risk frameworks built on COBIT and ISO standards.', scope: ['IT strategy and governance framework', 'Information security policy suite', 'ISO 27001 / 22301 implementation', 'IT risk management framework', 'Board and committee reporting'], who: ['Boards and IT strategy committees', 'CIOs and CISOs building programmes', 'Organisations seeking ISO certification'], del: ['Governance framework and charters', 'Approved policy set', 'Risk register and KPIs'] },
  'dpdp-compliance': { related: 'grc', img: '/images/dpdpaaa.avif', o: "Alignment with India's Digital Personal Data Protection Act obligations, through readiness assessments, data mapping, consent management and DPO services.", scope: ['DPDP readiness and gap assessment', 'Personal data discovery and mapping', 'Consent and notice management', 'Data protection impact assessments', 'DPO-as-a-service and breach response'], who: ['Any organisation processing personal data', 'Consumer-facing businesses', 'Significant data fiduciaries'], del: ['Gap report and roadmap', 'Data inventory and flow maps', 'Policies, notices and consent framework'] },
}

// Landing-page investor tiles open these inner pages.
export const investorPages = { 'investors/relations': 'investors/relations', 'investors/board': 'investors/board', 'investors/committees': 'investors/committees', 'investors/grievances': 'investors/grievances' }
