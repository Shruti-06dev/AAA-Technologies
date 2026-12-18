// Illustrative enterprise architecture model used by the visualisations.
// Audit areas reflect the services described on https://www.aaatechnologies.co.in/.

export const LAYERS = {
  data: { label: 'Data flow', color: '#00D5FF' },
  control: { label: 'Security control', color: '#3978FF' },
  identity: { label: 'Identity & access', color: '#8B7BFF' },
}

// Architecture nodes for the signature "connected infrastructure" section (viewBox 1100 x 640)
export const NODES = [
  {
    id: 'secops', label: 'Security Operations', glyph: 'shield', x: 550, y: 330,
    overview: 'The monitoring and response layer that observes every other component. Audit checks whether detection, logging and escalation actually cover the estate.',
    risks: ['Log gaps across systems', 'Unmonitored privileged activity', 'Untested incident runbooks'],
    audit: ['Incident response programme review', 'Log and monitoring coverage', 'Detection and prevention systems'],
  },
  {
    id: 'cloud', label: 'Cloud Infrastructure', glyph: 'cloud', x: 170, y: 130,
    overview: 'Public, private and hybrid workloads. The shared-responsibility boundary is where misconfiguration most often hides.',
    risks: ['Storage exposed to the public', 'Policy drift from baseline', 'Unreviewed third-party access'],
    audit: ['Configuration and hardening review', 'Access policy assessment', 'Regulatory alignment (RBI, SEBI, IRDAI)'],
  },
  {
    id: 'dc', label: 'Data Centers', glyph: 'rack', x: 550, y: 70,
    overview: 'Physical facilities and the server estate they house: power, access control, environment and resilience.',
    risks: ['Weak physical access control', 'Single points of failure', 'Untested recovery procedures'],
    audit: ['Data Center audit', 'Business continuity review', 'Operating system audit'],
  },
  {
    id: 'network', label: 'Network Systems', glyph: 'network', x: 930, y: 130,
    overview: 'Switching, routing, firewalls and segmentation that decide who can talk to what.',
    risks: ['Over-permissive firewall rules', 'Flat, unsegmented networks', 'Unpatched edge devices'],
    audit: ['Firewall audit', 'Network audit', 'Vulnerability assessment'],
  },
  {
    id: 'apps', label: 'Enterprise Applications', glyph: 'app', x: 120, y: 360,
    overview: 'Customer-facing and internal business applications, including web, mobile and ERP platforms.',
    risks: ['Injection and broken authentication', 'Insecure APIs', 'Excess functional privileges'],
    audit: ['Web application audit', 'Mobile application security', 'ERP and application security review'],
  },
  {
    id: 'db', label: 'Database Architecture', glyph: 'db', x: 980, y: 360,
    overview: 'Where business-critical data lives. Controls here determine the impact of every other failure.',
    risks: ['Excess privileges on service accounts', 'Unencrypted sensitive data', 'Unmonitored bulk exports'],
    audit: ['Database audit', 'Access and activity review', 'Data protection controls'],
  },
  {
    id: 'endpoints', label: 'Endpoint Devices', glyph: 'device', x: 290, y: 580,
    overview: 'Laptops, desktops, mobiles and connected devices used by staff and partners.',
    risks: ['Unmanaged devices', 'Missing patches', 'Removable-media leakage'],
    audit: ['Operating system audit', 'Endpoint hardening review', 'Policy compliance checks'],
  },
  {
    id: 'iam', label: 'Identity & Access', glyph: 'key', x: 810, y: 580,
    overview: 'The directory, authentication and entitlement layer that decides who may do what.',
    risks: ['Dormant privileged accounts', 'Excess entitlements', 'Overdue access reviews'],
    audit: ['Privileged access review', 'Control testing', 'Segregation-of-duties checks'],
  },
]

export const EDGES = [
  ['secops', 'cloud', 'control'], ['secops', 'dc', 'control'], ['secops', 'network', 'control'],
  ['secops', 'apps', 'control'], ['secops', 'db', 'control'], ['secops', 'endpoints', 'control'],
  ['secops', 'iam', 'identity'],
  ['cloud', 'dc', 'data'], ['dc', 'network', 'data'], ['cloud', 'apps', 'data'],
  ['network', 'db', 'data'], ['apps', 'endpoints', 'data'], ['endpoints', 'iam', 'identity'],
  ['iam', 'db', 'identity'],
]

// Seven-layer infrastructure stack (top to bottom) for the showcase
export const STACK = [
  {
    id: 'devices', label: 'Connected Devices', tag: 'L7',
    overview: 'Endpoints and connected devices that employees, partners and systems rely on every day.',
    risks: ['Unmanaged or unpatched devices', 'Weak local configuration', 'Data leaving via removable media'],
    activities: ['Endpoint configuration review', 'Policy compliance testing', 'Operating system audit'],
    scope: 'Workstations, mobiles, branch and field devices',
  },
  {
    id: 'applications', label: 'Business Applications', tag: 'L6',
    overview: 'Web, mobile and enterprise applications that carry transactions and customer data.',
    risks: ['Injection and authentication flaws', 'Insecure APIs', 'Excess user privileges'],
    activities: ['Web application audit', 'Mobile application security', 'Application systems security and functional review'],
    scope: 'Internet banking, portals, ERP, internal tools',
  },
  {
    id: 'database', label: 'Database Environments', tag: 'L5',
    overview: 'The systems of record. A single weak control here can expose the entire organisation.',
    risks: ['Over-privileged service accounts', 'Unencrypted data at rest', 'Weak activity monitoring'],
    activities: ['Database audit', 'Access and privilege review', 'Data protection assessment'],
    scope: 'Relational and non-relational databases, data warehouses',
  },
  {
    id: 'servers', label: 'Servers & Operating Systems', tag: 'L4',
    overview: 'The compute layer: operating systems, middleware and the configuration that holds them together.',
    risks: ['Outdated or unpatched systems', 'Default credentials', 'Configuration drift from baseline'],
    activities: ['Operating system audit', 'Secure configuration review', 'Vulnerability assessment'],
    scope: 'Windows, Linux and Unix servers, virtual hosts',
  },
  {
    id: 'network', label: 'Enterprise Network', tag: 'L3',
    overview: 'Segments, firewalls, routers and VPNs that carry every conversation between systems.',
    risks: ['Over-permissive firewall rules', 'Weak segmentation', 'Exposed management interfaces'],
    activities: ['Firewall audit', 'Network audit', 'Penetration testing'],
    scope: 'Perimeter, core, data-center and branch networks',
  },
  {
    id: 'cloud', label: 'Cloud & Hybrid', tag: 'L2',
    overview: 'Workloads that span on-premise and cloud. Responsibility is shared; accountability is not.',
    risks: ['Public storage exposure', 'IAM policy drift', 'Unmonitored third-party integrations'],
    activities: ['Cloud configuration review', 'Access policy assessment', 'Compliance mapping'],
    scope: 'IaaS, PaaS and SaaS tenants, hybrid connectivity',
  },
  {
    id: 'datacenter', label: 'Physical Data Center', tag: 'L1',
    overview: 'The foundation: facility, power, cooling, physical access and the resilience of the hardware.',
    risks: ['Weak physical access control', 'Single points of failure', 'Untested recovery'],
    activities: ['Data Center audit', 'Business continuity review', 'Environmental and access controls review'],
    scope: 'Primary and DR sites, server rooms, colocation',
  },
]

// Eight threat categories for the illustrative radar
export const THREATS = [
  { id: 'net', label: 'Network Vulnerabilities', domain: 'Network Security Audit', brief: 'Open ports, weak segmentation and unpatched perimeter devices give attackers a way in.', checks: ['Vulnerability assessment', 'Firewall rule-base review'] },
  { id: 'app', label: 'Application Security Risks', domain: 'Web Application Audit', brief: 'Flaws such as injection or broken authentication in business applications.', checks: ['Web and mobile application testing', 'Security code review'] },
  { id: 'acc', label: 'Unauthorized Access', domain: 'Access Control Review', brief: 'Brute force, shared accounts and privileged sessions outside approved windows.', checks: ['Privileged access review', 'Authentication control testing'] },
  { id: 'data', label: 'Data Exposure', domain: 'Data Protection Assessment', brief: 'Sensitive data reaching places it should not, through exports, storage or transfers.', checks: ['Data flow mapping', 'Encryption and retention checks'] },
  { id: 'cfg', label: 'Infrastructure Misconfiguration', domain: 'Operating System & Cloud Audit', brief: 'Default credentials, exposed storage and drift from the hardened baseline.', checks: ['Secure configuration review', 'Baseline comparison'] },
  { id: 'iam', label: 'Identity & Access Risks', domain: 'IAM Review', brief: 'Dormant accounts, excess entitlements and overdue access reviews.', checks: ['Entitlement review', 'Joiner-mover-leaver testing'] },
  { id: 'dbs', label: 'Database Security', domain: 'Database Audit', brief: 'Over-privileged service accounts and weak monitoring of sensitive tables.', checks: ['Database hardening review', 'Activity and privilege audit'] },
  { id: 'cmp', label: 'Compliance Gaps', domain: 'IT Assurance & Compliance', brief: 'Missing control evidence against regulators such as RBI, SEBI, IRDAI and UIDAI.', checks: ['Gap assessment', 'Control testing against requirements'] },
]
