// Structured content for the senior technical portfolio homepage.
// Production tools listed here (Supabase, GoHighLevel, HubSpot, Vercel, etc.) reflect
// real working experience. Architecture Lab items are explicitly labeled as
// demonstrations and are kept separate from confirmed production tools.

export const hero = {
  title: 'Senior Software, Web, Backend and Systems Engineer',
  subtitle:
    '10+ Years Across Software Development, Web Systems, Backend Engineering, Automation and Technical Operations',
  headline: 'Full stack systems built for real operations.',
  summary:
    'The work below spans the complete technical lifecycle: application interfaces, backend services, databases, APIs, integrations, CRM workflows, automation, analytics, deployment, and production monitoring. Each layer is treated as production infrastructure, with verification steps to match.',
}

export interface Capability {
  title: string
  summary: string
  items: string[]
}

export const capabilities: Capability[] = [
  {
    title: 'Software and Application Engineering',
    summary:
      'Application interfaces and internal tools built to hold up under real usage, not just render correctly in a preview.',
    items: [
      'Web applications',
      'Internal applications',
      'User interfaces',
      'Admin interfaces',
      'Responsive implementation',
      'Forms and validation',
      'Routing',
      'State driven interfaces',
      'Application workflows',
      'Production deployment',
    ],
  },
  {
    title: 'Backend Engineering',
    summary:
      'Server side logic that handles the business rules, validation, and integration work behind every interface.',
    items: [
      'REST APIs',
      'Webhook endpoints',
      'Server side business logic',
      'Structured JSON processing',
      'Input validation',
      'Authentication aware workflows',
      'Authorization concepts',
      'Role based logic',
      'Retry handling',
      'Failure recovery',
      'Logging',
      'Third party integrations',
    ],
  },
  {
    title: 'Database and Data Engineering',
    summary:
      'Relational data models designed around how the application actually reads and writes data.',
    items: [
      'Supabase',
      'PostgreSQL based application architecture',
      'Relational data modeling',
      'Operational records',
      'Submission storage',
      'Role based data access',
      'Data synchronization',
      'Reporting datasets',
      'Structured JSON',
      'CSV imports and exports',
      'Data integrity',
      'Duplicate prevention',
    ],
  },
  {
    title: 'CRM and Automation Architecture',
    summary:
      'Lead and customer lifecycle systems that connect the front end to CRM platforms and follow up automation.',
    items: [
      'GoHighLevel',
      'HubSpot',
      'PracticeQ',
      'IntakeQ',
      'Lead lifecycle logic',
      'Pipeline architecture',
      'Tags and routing',
      'Booking workflows',
      'Email automation',
      'SMS automation',
      'Follow up sequences',
      'Recovery logic',
      'Zapier',
      'n8n',
      'Make',
    ],
  },
  {
    title: 'Analytics and Search Systems',
    summary:
      'Tracking implementations built to produce accurate data, and search visibility work grounded in how discovery actually happens.',
    items: [
      'Google Tag Manager',
      'Google Analytics 4',
      'Custom events',
      'Conversion tracking',
      'UTM persistence',
      'Tracking audits',
      'Microsoft Clarity',
      'Technical SEO',
      'Local SEO',
      'Answer engine optimization (AEO)',
      'Generative engine optimization (GEO)',
      'Search and crawler readiness',
    ],
  },
  {
    title: 'Deployment and Technical Operations',
    summary:
      'The operational side of shipping software: source control, hosting, DNS, email authentication, and production verification.',
    items: [
      'Git',
      'GitHub',
      'Vercel',
      'Cloudways',
      'GitHub Pages',
      'WordPress',
      'Kadence',
      'Squarespace',
      'DNS',
      'SSL',
      'SPF',
      'DKIM',
      'DMARC',
      'Production builds',
      'Regression testing',
      'Responsive QA',
      'Production verification',
      'Troubleshooting',
    ],
  },
]

export interface ArchitectureLayer {
  title: string
  items: string[]
}

export const systemsArchitectureLayers: ArchitectureLayer[] = [
  {
    title: 'Application Layer',
    items: ['Web applications', 'Internal tools', 'Dashboards', 'Forms', 'Booking experiences', 'Admin interfaces', 'User workflows'],
  },
  {
    title: 'Backend Layer',
    items: ['REST APIs', 'Webhook processing', 'Business logic', 'Validation', 'Authentication', 'Authorization concepts', 'Role based access', 'Retry handling', 'Error handling', 'Logging'],
  },
  {
    title: 'Database Layer',
    items: ['Supabase', 'PostgreSQL', 'Relational records', 'Application data', 'Operational data', 'Submissions', 'Permissions', 'Reporting data', 'Audit friendly records'],
  },
  {
    title: 'Integration Layer',
    items: ['REST APIs', 'Webhooks', 'Zapier', 'n8n', 'Make', 'CRM platforms', 'Third party services', 'Payload mapping', 'Data synchronization'],
  },
  {
    title: 'Observability Layer',
    items: ['Application logs', 'API telemetry', 'Service health', 'Database health', 'Performance indicators', 'Errors', 'Alerting concepts', 'Operational investigation'],
  },
  {
    title: 'Operations Layer',
    items: ['Source control', 'Deployment', 'DNS', 'SSL', 'Production QA', 'Regression testing', 'Release validation', 'Troubleshooting', 'Documentation'],
  },
]

export interface ExpertiseGroup {
  title: string
  items: string[]
}

export const developmentExpertise: ExpertiseGroup[] = [
  {
    title: 'Frontend and Web Engineering',
    items: [
      'Semantic HTML', 'Modern CSS', 'Responsive layouts', 'JavaScript', 'React', 'Next.js',
      'Reusable components', 'Component architecture', 'Forms', 'Validation',
      'Client side routing', 'Server side routing', 'Dynamic content', 'State driven UI',
      'API connected interfaces', 'Mobile QA', 'Cross browser QA', 'Performance review',
      'Analytics integration', 'Accessibility awareness',
    ],
  },
  {
    title: 'Backend Engineering',
    items: [
      'REST API implementation', 'Webhook endpoints', 'Server side logic',
      'JSON request and response processing', 'Payload validation', 'Data mapping',
      'Authentication aware workflows', 'Role based authorization logic', 'Business rules',
      'Error handling', 'Retry logic', 'Duplicate prevention', 'Logging',
      'Third party integrations', 'Backend orchestration', 'Internal application workflows',
    ],
  },
  {
    title: 'Database and Data Engineering',
    items: [
      'Supabase', 'PostgreSQL based systems', 'Relational data structures', 'Tables and records',
      'Access control', 'Role based data visibility', 'Operational data', 'Submission storage',
      'CRM synchronized data', 'Employee and internal system records', 'Structured JSON',
      'CSV workflows', 'Google Sheets', 'Airtable', 'Reporting preparation', 'Data integrity',
      'Duplicate prevention',
    ],
  },
  {
    title: 'Engineering Quality',
    items: [
      'Git source control', 'Repository checkpoints', 'Production build validation',
      'TypeScript validation where applicable', 'Linting', 'Automated tests where applicable',
      'Regression testing', 'API validation', 'Responsive QA', 'Console error review',
      'Production verification', 'Technical troubleshooting', 'Documentation', 'Release safety',
    ],
  },
]

export interface BackendStage {
  n: number
  title: string
  detail: string
}

export const backendFlowIntro =
  'Frontend interfaces are only one part of the system. A typical submission flow spans validation, persistence, CRM synchronization, automation, and analytics before it is considered complete.'

export const backendFlowStages: BackendStage[] = [
  { n: 1, title: 'Form submission', detail: 'A user submits an application or inquiry form from the web application.' },
  { n: 2, title: 'Request validation', detail: 'The backend validates the request payload and rejects malformed or incomplete submissions.' },
  { n: 3, title: 'Database write', detail: 'The system creates or updates a database record for the submission.' },
  { n: 4, title: 'CRM synchronization', detail: 'The associated CRM contact is created or updated to reflect the new submission.' },
  { n: 5, title: 'Lifecycle routing', detail: 'Workflow logic determines the lifecycle stage and routes the record accordingly.' },
  { n: 6, title: 'Automated notification', detail: 'Automation sends the required internal and customer facing notifications.' },
  { n: 7, title: 'Analytics event', detail: 'A conversion event is recorded against the submission.' },
]

export const backendCrossCutting = [
  'Failures are logged with enough context to investigate after the fact.',
  'Duplicate submissions are detected and prevented before they reach the database or CRM.',
]

export interface DataEntity {
  name: string
  fields: string[]
}

export const dataModelLabel = 'Representative Application Data Model'
export const dataModelNote =
  'This model illustrates how application data is typically structured for systems of this type. It is not a specific production client schema.'

export const dataModelEntities: DataEntity[] = [
  { name: 'Users', fields: ['id', 'email', 'role', 'created_at'] },
  { name: 'Profiles', fields: ['id', 'user_id', 'display_name', 'organization_id'] },
  { name: 'Organizations', fields: ['id', 'name', 'plan', 'created_at'] },
  { name: 'Applications', fields: ['id', 'organization_id', 'type', 'status', 'created_at'] },
  { name: 'Submissions', fields: ['id', 'application_id', 'payload', 'status', 'submitted_at'] },
  { name: 'Activities', fields: ['id', 'submission_id', 'actor', 'action', 'occurred_at'] },
  { name: 'Integration Events', fields: ['id', 'submission_id', 'provider', 'event_type', 'status'] },
  { name: 'Audit Logs', fields: ['id', 'entity', 'entity_id', 'change', 'recorded_at'] },
]

export const dataModelRelationships = [
  'Users have one Profile.',
  'Profiles belong to an Organization.',
  'Organizations have many Applications.',
  'Applications have many Submissions.',
  'Submissions have many Activities.',
  'Submissions have many Integration Events, one per external system synchronized.',
  'All entities write to Audit Logs on create, update, and status change.',
]

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PATCH'
  path: string
  desc: string
}

export const apiSurfaceLabel = 'Representative API Surface'
export const apiSurfaceNote =
  'This reflects a typical backend API design for systems of this type. It is presented as an architecture illustration rather than a live production endpoint list for this site.'

export const apiEndpoints: ApiEndpoint[] = [
  { method: 'POST', path: '/api/submissions', desc: 'Create a new form or application submission' },
  { method: 'GET', path: '/api/records', desc: 'List records with role based filtering' },
  { method: 'PATCH', path: '/api/records/:id', desc: 'Update a record and its lifecycle status' },
  { method: 'POST', path: '/api/webhooks/crm', desc: 'Receive inbound CRM lifecycle events' },
  { method: 'POST', path: '/api/integrations/sync', desc: 'Trigger a manual synchronization run' },
  { method: 'GET', path: '/api/health', desc: 'Report service and dependency health' },
]

export const apiResponsibilities = [
  'Authentication', 'Authorization', 'Payload validation', 'Database access',
  'External API integration', 'Structured error responses', 'Logging',
  'Request correlation IDs', 'Retries for transient failures',
]

export interface WorkCategory {
  title: string
  summary: string
  items: string[]
}

export const selectedWork: WorkCategory[] = [
  {
    title: 'Full Stack Web Systems',
    summary: 'End to end web systems covering the interface, backend integration, and the operational work to ship and verify them.',
    items: ['Frontend implementation', 'Backend integration', 'Forms', 'Booking or inquiry logic', 'Analytics', 'Deployment', 'Production QA'],
  },
  {
    title: 'Internal Business Applications',
    summary: 'Internal tools for day to day operations, built with role based access and tested like production software.',
    items: ['Role based access', 'Operational records', 'Attendance', 'Tasks', 'Leave', 'Payroll related workflow concepts', 'Backend orchestration', 'Testing'],
  },
  {
    title: 'API and Webhook Integrations',
    summary: 'Integration layers that keep external systems in sync without silently dropping or duplicating data.',
    items: ['REST APIs', 'Webhook processing', 'Payload mapping', 'Third party services', 'CRM synchronization', 'Logging', 'Retry logic', 'Failure handling'],
  },
  {
    title: 'CRM Lifecycle Systems',
    summary: 'Lead and customer lifecycle logic spanning intake through booking, follow up, and recovery.',
    items: ['Lead intake', 'Pipeline stages', 'Tags', 'Routing', 'Booking', 'Email', 'SMS', 'Pause and resume logic', 'Recovery workflows'],
  },
  {
    title: 'Analytics Architecture',
    summary: 'Tracking implementations audited against real user behavior, not just checked for the presence of a tag.',
    items: ['Google Tag Manager', 'Google Analytics 4', 'Custom events', 'Conversion events', 'UTM persistence', 'Tracking audits', 'Production verification'],
  },
  {
    title: 'Technical SEO and Web Operations',
    summary: 'Search and infrastructure fundamentals that determine whether a site is actually reachable and indexable.',
    items: ['Metadata', 'Indexation', 'Search readiness', 'Local search', 'AEO', 'GEO', 'DNS', 'SSL', 'Deployments', 'Production QA'],
  },
]

export interface ProcessStep {
  title: string
  description: string
  items: string[]
}

export const engineeringProcess: ProcessStep[] = [
  {
    title: 'Audit',
    description: 'Review the existing system before changing anything.',
    items: ['Architecture', 'Code', 'Database', 'Integrations', 'Analytics', 'Deployment', 'Dependencies', 'Existing production issues'],
  },
  {
    title: 'Design',
    description: 'Define the structure and contracts before writing implementation code.',
    items: ['Application structure', 'Database relationships', 'API contracts', 'Workflow logic', 'Permissions', 'Error handling', 'Monitoring requirements', 'Deployment plan'],
  },
  {
    title: 'Implement',
    description: 'Build each layer against the design, not around it.',
    items: ['Application', 'Backend', 'Database', 'Integrations', 'Automation', 'Analytics', 'Deployment configuration'],
  },
  {
    title: 'Verify',
    description: 'Confirm the system behaves correctly before calling it done.',
    items: ['Build', 'TypeScript', 'Lint', 'APIs', 'Data', 'Logs', 'Responsive behavior', 'Regression safety', 'Production behavior'],
  },
]

export interface StackGroup {
  title: string
  items: string[]
  isLab?: boolean
}

export const techStackGroups: StackGroup[] = [
  { title: 'Web Engineering', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Responsive UI', 'Component architecture', 'Forms', 'Routing'] },
  { title: 'Backend', items: ['REST APIs', 'Webhooks', 'JSON', 'Server logic', 'Validation', 'Authentication aware workflows', 'Role based authorization logic', 'Logging', 'Retries', 'Error handling'] },
  { title: 'Database', items: ['Supabase', 'PostgreSQL', 'Relational data', 'Structured JSON', 'Google Sheets', 'Airtable', 'CSV', 'Reporting data'] },
  { title: 'Automation', items: ['Zapier', 'n8n', 'Make', 'Conditional workflows', 'Scheduled jobs', 'Retries', 'Data synchronization'] },
  { title: 'CRM', items: ['GoHighLevel', 'HubSpot', 'PracticeQ', 'IntakeQ', 'Pipeline architecture', 'Lifecycle automation', 'Lead routing'] },
  { title: 'Analytics', items: ['Google Tag Manager', 'Google Analytics 4', 'Microsoft Clarity', 'Custom events', 'Conversion tracking', 'UTM persistence'] },
  { title: 'Deployment and Operations', items: ['Git', 'GitHub', 'Vercel', 'GitHub Pages', 'Cloudways', 'WordPress', 'Kadence', 'Squarespace', 'DNS', 'SSL', 'SPF', 'DKIM', 'DMARC', 'Production QA'] },
  {
    title: 'Architecture Lab',
    isLab: true,
    items: ['Azure Monitor (concept)', 'Log Analytics (concept)', 'KQL', 'APM', 'Grafana style dashboards', 'ServiceNow ITOM (concept)', 'AIOps (concept)', 'Ansible (concept)'],
  },
]

export interface IndustryDemo {
  href: string
  src: string
  alt: string
  tag: string
  title: string
  brand: string
  desc: string
  tags?: string[]
  cta?: string
}

export const industryDemos: IndustryDemo[] = [
  {
    href: '/loan-process',
    src: 'https://images.unsplash.com/photo-1747037941864-74595e4ff56d?auto=format&fit=crop&q=80&w=800',
    alt: 'Home loan concept with keys, money, and miniature houses',
    tag: 'Finance',
    title: 'ClearPath Lending',
    brand: 'Loan Process Demo',
    desc: 'Mortgage pre-approval flow with rate tables, dashboard mockup, and a dedicated advisor experience.',
  },
  {
    href: '/healthcare-clinic',
    src: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800',
    alt: 'Doctor reviewing patient records in a medical clinic',
    tag: 'Healthcare',
    title: 'ClearCare Medical',
    brand: 'Healthcare Clinic Demo',
    desc: 'Patient booking portal with same-day appointments, service grid, and insurance chip display.',
  },
  {
    href: '/real-estate',
    src: 'https://images.unsplash.com/photo-1741156386380-0236c72eb6f9?auto=format&fit=crop&q=80&w=800',
    alt: 'House keys handed over inside a bright modern home',
    tag: 'Real Estate',
    title: 'Harbor Realty Group',
    brand: 'Real Estate Demo',
    desc: 'Luxury property listings with agent profiles, stat bar, and a free home valuation CTA.',
  },
  {
    href: '/digital-marketing',
    src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    alt: 'Analytics dashboard and charts on a laptop screen',
    tag: 'Marketing',
    title: 'Apex Digital Agency',
    brand: 'Digital Marketing Demo',
    desc: 'Campaign analytics dashboard, live metrics grid, pricing tiers, and a free audit request form.',
  },
  {
    href: '/crm-automation',
    src: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=800',
    alt: 'Business team collaborating around a meeting table',
    tag: 'Operations',
    title: 'FlowSync CRM',
    brand: 'CRM Automation Demo',
    desc: 'Sales pipeline kanban board, before/after comparison, integrations grid, and demo booking flow.',
  },
  {
    href: '/law-firm',
    src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800',
    alt: 'Modern glass office hallway for a professional law firm',
    tag: 'Legal',
    title: 'Sterling Legal Group',
    brand: 'Law Firm Demo',
    desc: 'Premium law firm site with practice areas, attorney profiles, and consultation booking.',
  },
  {
    href: '/construction',
    src: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800',
    alt: 'Construction team standing on an active building site',
    tag: 'Construction',
    title: 'SummitBuild Contractors',
    brand: 'Construction Demo',
    desc: 'Bold contractor site with services grid, project process timeline, and estimate request form.',
  },
  {
    href: '/restaurant',
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    alt: 'Modern restaurant interior with warm seating and dining tables',
    tag: 'Hospitality',
    title: 'Ember Table Bistro',
    brand: 'Restaurant Demo',
    desc: 'Elegant bistro with featured menu cards, private dining section, reviews, and reservations.',
  },
  {
    href: '/salon-spa',
    src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800',
    alt: 'Client receiving a skincare facial treatment at a spa',
    tag: 'Wellness',
    title: 'Luma Skin and Spa',
    brand: 'Salon and Spa Demo',
    desc: 'Soft luxury spa site with service menu, treatment packages, and appointment booking form.',
  },
  {
    href: '/ecommerce',
    src: 'https://images.unsplash.com/photo-1556740714-a8395b3bf30f?auto=format&fit=crop&q=80&w=800',
    alt: 'Retail checkout counter with tablet and mobile payment',
    tag: 'Ecommerce',
    title: 'Nova Goods',
    brand: 'Ecommerce Demo',
    desc: 'Clean retail site with product categories, featured items grid, trust badges, and email signup.',
  },
  {
    href: '/insurance',
    src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    alt: 'Business insurance planning meeting with laptops and documents',
    tag: 'Insurance',
    title: 'ShieldPoint Insurance',
    brand: 'Insurance Demo',
    desc: 'Professional insurance site with coverage types, quote process steps, and free quote form.',
  },
  {
    href: '/enterprise-observability',
    src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    alt: 'Server racks in a data center with status indicator lights',
    tag: 'IT Operations',
    title: 'Enterprise Monitoring & Observability',
    brand: 'Enterprise Observability Demo',
    desc: 'Hybrid-cloud monitoring architecture covering service health, APM, centralized logging, KQL analysis, incident workflows, AIOps correlation, and automated remediation.',
    tags: ['Azure Monitor', 'KQL', 'APM', 'Grafana', 'ITOM', 'AIOps', 'Ansible'],
    cta: 'View Observability Demo',
  },
]
