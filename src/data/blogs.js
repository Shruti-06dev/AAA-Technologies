// The six briefings for /blog and /blog/<slug>, enriched with verified facts from sentinelContent.js and sentinelPages2.json.
// Each article uses a distinct topic-matched image from public/images/.
export const blogs = [
  {
    slug: 'dpdp-act-compliance-essentials',
    category: 'DPDP Compliance',
    title: 'DPDP Act 2023 Readiness for Indian Enterprises',
    excerpt: "Key obligations under India's Digital Personal Data Protection Act — from data mapping and consent frameworks to DPIA and SDF compliance.",
    body: [
      'Organisations handling personal data in India need structured gap analysis, transparent consent tracking, and ongoing governance to align with the Digital Personal Data Protection Act, 2023.',
      'Compliance relies on putting practical controls in place for lawful processing, valid consent, purpose limitation, data minimisation, accuracy, storage limitation, and clear organisational accountability.',
      'Starting with a readiness assessment maps current practices against the Act and produces a prioritised remediation roadmap, supported by personal data inventories, Data Protection Impact Assessments, processor agreements, and staff awareness.',
    ],
    focusAreas: [
      'DPDP Readiness Assessment & prioritised remediation roadmap',
      'Personal Data Mapping & Inventory across departments',
      'Consent Management & Data Protection Impact Assessment (DPIA)',
      'Data Processing Agreements (DPA) & DPO as a Service',
      'Significant Data Fiduciary (SDF) annual audits',
    ],
    deliverables: ['Gap report and roadmap', 'Data inventory and flow maps', 'Policies, notices and consent framework'],
    image: '/images/dpdpaaa.avif',
    relatedService: { to: 'services/dpdp-compliance', label: 'DPDP Compliance' },
    related: ['it-governance', 'it-systems-audit', 'it-security-audit'],
  },
  {
    slug: 'cyber-security-audit-and-crisis-readiness',
    category: 'Cyber Security Audit',
    title: 'Cyber Security Audit: Policies, Controls & Crisis Readiness',
    excerpt: 'Assessing organisational cyber security policies, technical controls, and regulatory compliance to prevent and respond to threats.',
    body: [
      'A cyber security audit gives leadership an objective assessment of cyber security policies, procedures, and their operating effectiveness against CERT-In guidelines and sector regulations.',
      'Because the threat landscape evolves continuously, audits look beyond checklist compliance to identify internal control and regulatory deficiencies, evaluate security operations, and validate incident response readiness.',
      'By combining structured risk assessments with defined governance, Cyber Crisis Management Plans (CCMP), and perimeter defence reviews, organisations can prioritise remediation and strengthen long-term resilience.',
    ],
    focusAreas: [
      'Formation of Cyber Security Policies & Procedures',
      'Cyber Crisis Management Plan (CCMP) & Incident Response',
      'Data loss prevention & network access controls',
      'Physical, logical, and detection/prevention controls',
    ],
    deliverables: ['CERT-In format audit report', 'Risk-rated findings and fixes', 'Retest and closure certificate'],
    image: '/images/cyber-overview-hero.png',
    relatedService: { to: 'services/cyber-security-audit', label: 'Cyber Security Audit' },
    related: ['it-security-audit', 'it-assurance-bcp', 'it-systems-audit'],
  },
  {
    slug: 'enterprise-it-governance-frameworks',
    category: 'IT Governance',
    title: 'IT Governance Frameworks for Business Alignment',
    excerpt: 'Directing and controlling enterprise IT activities using COBIT, Val IT, Balanced Scorecard, and IT Maturity Models.',
    body: [
      'IT Governance is the framework through which enterprise IT activities are directed and controlled so technology investments actively support strategic business objectives and stakeholder expectations.',
      'Rather than treating IT in isolation, structured governance optimises value by establishing clear principles, policies, standards, guidelines, and procedures alongside enterprise portfolio alignment and risk monitoring.',
      'Recognised frameworks—including COBIT, Val IT, Balanced Scorecard, and IT Maturity Models—help executive leadership and boards measure capability, manage IT risk, and align ISO 27001 / 22301 programmes with business priorities.',
    ],
    focusAreas: [
      'COBIT (ISACA) for enterprise IT governance & control',
      'Val IT for business value optimization from IT investments',
      'Balanced Scorecard & IT Business Maturity Models',
      'Governance, risk monitoring, and board-level oversight',
    ],
    deliverables: ['Governance framework and charters', 'Approved policy set', 'Risk register and KPIs'],
    image: '/images/it-governance-hero.png',
    relatedService: { to: 'services/it-governance', label: 'IT Governance' },
    related: ['dpdp-compliance', 'it-systems-audit', 'it-security-audit'],
  },
  {
    slug: 'it-systems-audit-infrastructure-review',
    category: 'IT Systems Audit',
    title: 'IT Systems Audit: Infrastructure, Core Systems & Regulatory Review',
    excerpt: 'Examining IT management controls to safeguard assets, ensure data integrity, and verify UIDAI, RBI, SEBI, and NPCI compliance.',
    body: [
      'IT Systems Audits examine management and technical controls across an organisation’s IT infrastructure to confirm that critical systems safeguard assets, preserve data integrity, and operate reliably.',
      'Coverage spans core infrastructure—operating systems, databases, firewalls, IDS, networks, and data centres—as well as mission-critical platforms such as Core Banking, ATM networks, Internet Banking, and ERP systems.',
      'For regulated financial and public-sector entities, independent evidence gathering and control reviews verify ongoing alignment with statutory and regulatory mandates from bodies such as RBI, SEBI, UIDAI, and NPCI.',
    ],
    focusAreas: [
      'Operating System, Database, Firewall, IDS & Network Audits',
      'Core Banking, ATM, Internet Banking & ERP Audits',
      'Data Center & Data Migration Audits',
      'Compliance with UIDAI, RBI, SEBI & NPCI guidelines',
    ],
    deliverables: ['Control-wise audit findings', 'Risk and impact assessment', 'Action plan with owners'],
    image: '/images/it-audit-hero.png',
    relatedService: { to: 'services/it-systems-audit', label: 'IT Systems Audit' },
    related: ['cyber-security-audit', 'it-governance', 'it-assurance-bcp'],
  },
  {
    slug: 'it-assurance-bcp-and-forensics',
    category: 'IT Assurance & Compliance',
    title: 'IT Assurance, Business Continuity & Digital Forensics',
    excerpt: 'Strengthening operational resilience through Business Continuity Planning (BCP), policy compliance, and computer crime investigation.',
    body: [
      'IT Assurance and Compliance delivers an independent review of records, controls, and operational procedures—helping organisations maintain regulatory alignment across RBI, SEBI, and IRDAI mandates without last-minute audit scrambles.',
      'Business Continuity Planning (BCP) ensures critical people, processes, and infrastructure can prevent, absorb, and recover rapidly from disruptions ranging from cyber incidents to natural disasters.',
      'When suspicious activity or system compromise occurs, computer crime investigation and digital forensics preserve electronic evidence, reconstruct damaged systems, recover lost data, and document findings in clear technical reports.',
    ],
    focusAreas: [
      'Business Continuity Planning (BCP) & Policy Compliance',
      'Recovering damaged or hidden system data',
      'Digital evidence preservation & incident reconstruction',
      'Technical forensic reporting & IT security training',
    ],
    deliverables: ['Regulator-format audit report', 'Compliance gap register', 'Board-level summary'],
    image: '/images/compliance-audit.png',
    relatedService: { to: 'services/it-assurance-compliance', label: 'IT Assurance & Compliance' },
    related: ['cyber-security-audit', 'it-security-audit', 'dpdp-compliance'],
  },
  {
    slug: 'it-security-audit-is-controls',
    category: 'IT Security Audit',
    title: 'IT Security Audit: Technical, Physical & Administrative Controls',
    excerpt: 'Evaluating information security posture through VAPT, IS control reviews, and ISO 27001 aligned security policies.',
    body: [
      'An IT Security Audit evaluates how effectively an organisation protects its information assets across people, processes, and technology—covering technical, physical, and administrative controls.',
      'Reviews examine everything from physical data-centre safeguards and access controls to logical database security, application systems reviews, and web or mobile vulnerability and penetration testing.',
      'Benchmarking against ISO 27001:2022 and internal IS policies equips leadership with clear risk ratings, a practical remediation plan, and verification upon closure.',
    ],
    focusAreas: [
      'Vulnerability & Penetration Testing (Web & Mobile)',
      'Application systems security & IS control reviews',
      'ISO 27001 implementation & IS Security Policy formation',
      'Compliance with internal IS policies and procedures',
    ],
    deliverables: ['Audit report with risk ratings', 'Management action plan', 'Compliance certificate on closure'],
    image: '/images/it-security-hero.png',
    relatedService: { to: 'services/it-security-audit', label: 'IT Security Audit' },
    related: ['cyber-security-audit', 'it-systems-audit', 'it-assurance-bcp'],
  },
]

const relatedSlugMap = {
  'dpdp-compliance': 'dpdp-act-compliance-essentials',
  'cyber-security-audit': 'cyber-security-audit-and-crisis-readiness',
  'it-governance': 'enterprise-it-governance-frameworks',
  'it-systems-audit': 'it-systems-audit-infrastructure-review',
  'it-assurance-bcp': 'it-assurance-bcp-and-forensics',
  'it-security-audit': 'it-security-audit-is-controls',
}

export const blogCategories = ['All', ...new Set(blogs.map((b) => b.category))]
export const findBlog = (view) => blogs.find((b) => view === `blog/${b.slug}`)
export const getRelatedBlogs = (post) =>
  (post.related || [])
    .map((key) => blogs.find((b) => b.slug === (relatedSlugMap[key] || key)))
    .filter(Boolean)
