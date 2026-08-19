// Structured demo data for the Enterprise Observability dashboard.
// All values are simulated for portfolio demonstration purposes only.

export type HealthStatus = 'healthy' | 'warning' | 'critical'

export interface Kpi {
  label: string
  value: string
  sub: string
  status: HealthStatus
}

export const kpis: Kpi[] = [
  { label: 'Service Availability', value: '99.94%', sub: 'Last 24 hours', status: 'healthy' },
  { label: 'Active Services', value: '38 / 40 Healthy', sub: '2 services degraded', status: 'warning' },
  { label: 'Open Incidents', value: '7', sub: '2 Critical', status: 'critical' },
  { label: 'Avg. API Latency', value: '287 ms', sub: '+14% vs. baseline', status: 'warning' },
  { label: 'Error Rate', value: '1.8%', sub: 'Threshold: 1.5%', status: 'critical' },
]

export interface ServiceHealth {
  name: string
  status: HealthStatus
  availability: string
  latency: string
  errorRate: string
  region: string
  issue: string
}

export const services: ServiceHealth[] = [
  {
    name: 'Customer Portal',
    status: 'warning',
    availability: '99.81%',
    latency: '410ms',
    errorRate: '2.1%',
    region: 'East US',
    issue: 'Degraded — elevated latency from Payment API dependency',
  },
  {
    name: 'Identity API',
    status: 'healthy',
    availability: '99.98%',
    latency: '112ms',
    errorRate: '0.3%',
    region: 'East US',
    issue: 'No active alerts',
  },
  {
    name: 'Payment Gateway',
    status: 'critical',
    availability: '98.72%',
    latency: '1.42s',
    errorRate: '6.8%',
    region: 'Southeast Asia',
    issue: 'External dependency timeout — see INC-10482',
  },
  {
    name: 'Notification Service',
    status: 'warning',
    availability: '99.76%',
    latency: '265ms',
    errorRate: '1.4%',
    region: 'East US',
    issue: 'Delivery delays — queue backlog building',
  },
  {
    name: 'Reporting API',
    status: 'warning',
    availability: '99.88%',
    latency: '510ms',
    errorRate: '2.2%',
    region: 'East US',
    issue: 'Elevated latency on nightly aggregation window',
  },
  {
    name: 'SQL Primary',
    status: 'healthy',
    availability: '99.99%',
    latency: '8ms',
    errorRate: '0.1%',
    region: 'East US',
    issue: 'No active alerts',
  },
  {
    name: 'Azure App Service',
    status: 'warning',
    availability: '99.90%',
    latency: '198ms',
    errorRate: '0.6%',
    region: 'East US',
    issue: 'az-prod-web-02 CPU threshold exceeded (82%)',
  },
  {
    name: 'Integration Worker',
    status: 'healthy',
    availability: '99.95%',
    latency: '84ms',
    errorRate: '0.4%',
    region: 'East US',
    issue: 'No active alerts',
  },
]

export interface ApmPoint {
  hoursAgo: number
  requests: number
  avgResponseMs: number
  p95Ms: number
}

// 24 hourly samples, oldest to newest. Last 3 points reflect the payment
// provider timeout incident dragging average and tail latency upward.
export const apmSeries: ApmPoint[] = [
  { hoursAgo: 23, requests: 1100, avgResponseMs: 190, p95Ms: 380 },
  { hoursAgo: 22, requests: 980, avgResponseMs: 185, p95Ms: 360 },
  { hoursAgo: 21, requests: 900, avgResponseMs: 188, p95Ms: 370 },
  { hoursAgo: 20, requests: 1050, avgResponseMs: 182, p95Ms: 355 },
  { hoursAgo: 19, requests: 1400, avgResponseMs: 195, p95Ms: 390 },
  { hoursAgo: 18, requests: 2200, avgResponseMs: 205, p95Ms: 410 },
  { hoursAgo: 17, requests: 3400, avgResponseMs: 210, p95Ms: 420 },
  { hoursAgo: 16, requests: 4600, avgResponseMs: 215, p95Ms: 430 },
  { hoursAgo: 15, requests: 5300, avgResponseMs: 218, p95Ms: 440 },
  { hoursAgo: 14, requests: 5800, avgResponseMs: 222, p95Ms: 450 },
  { hoursAgo: 13, requests: 6100, avgResponseMs: 220, p95Ms: 445 },
  { hoursAgo: 12, requests: 6300, avgResponseMs: 224, p95Ms: 455 },
  { hoursAgo: 11, requests: 6050, avgResponseMs: 219, p95Ms: 448 },
  { hoursAgo: 10, requests: 5900, avgResponseMs: 221, p95Ms: 452 },
  { hoursAgo: 9, requests: 5700, avgResponseMs: 225, p95Ms: 460 },
  { hoursAgo: 8, requests: 5500, avgResponseMs: 230, p95Ms: 470 },
  { hoursAgo: 7, requests: 5350, avgResponseMs: 228, p95Ms: 465 },
  { hoursAgo: 6, requests: 5200, avgResponseMs: 235, p95Ms: 480 },
  { hoursAgo: 5, requests: 5100, avgResponseMs: 240, p95Ms: 490 },
  { hoursAgo: 4, requests: 4950, avgResponseMs: 260, p95Ms: 560 },
  { hoursAgo: 3, requests: 4800, avgResponseMs: 340, p95Ms: 900 },
  { hoursAgo: 2, requests: 4600, avgResponseMs: 480, p95Ms: 1400 },
  { hoursAgo: 1, requests: 4300, avgResponseMs: 540, p95Ms: 1750 },
  { hoursAgo: 0, requests: 4100, avgResponseMs: 560, p95Ms: 1900 },
]

export interface EndpointRow {
  endpoint: string
  requests: string
  avgLatency: string
  p95: string
  errorRate: string
  degraded?: boolean
}

export const endpoints: EndpointRow[] = [
  { endpoint: 'POST /api/auth/login', requests: '18.4k', avgLatency: '188ms', p95: '410ms', errorRate: '0.7%' },
  { endpoint: 'GET /api/customers', requests: '11.2k', avgLatency: '240ms', p95: '620ms', errorRate: '1.1%' },
  { endpoint: 'POST /api/payments', requests: '7.1k', avgLatency: '840ms', p95: '1.9s', errorRate: '4.9%', degraded: true },
  { endpoint: 'GET /api/reports', requests: '3.8k', avgLatency: '510ms', p95: '1.1s', errorRate: '2.2%' },
]

export interface InfraResource {
  name: string
  type: string
  cpu: number
  memOrConn: { label: string; value: number }
  diskOrStorage: { label: string; value: number }
  network?: string
  instances: string
  region: string
  status: HealthStatus
}

export const infrastructure: InfraResource[] = [
  {
    name: 'az-prod-web-01',
    type: 'Azure App Service',
    cpu: 54,
    memOrConn: { label: 'Memory', value: 61 },
    diskOrStorage: { label: 'Disk', value: 40 },
    network: '22 Mbps',
    instances: '3',
    region: 'East US',
    status: 'healthy',
  },
  {
    name: 'az-prod-web-02',
    type: 'Azure VM',
    cpu: 82,
    memOrConn: { label: 'Memory', value: 71 },
    diskOrStorage: { label: 'Disk', value: 64 },
    network: '38 Mbps',
    instances: '1',
    region: 'East US',
    status: 'warning',
  },
  {
    name: 'sql-prod-primary',
    type: 'SQL Database',
    cpu: 63,
    memOrConn: { label: 'Connections', value: 82 },
    diskOrStorage: { label: 'Storage', value: 76 },
    instances: '1 primary / 2 replica',
    region: 'East US',
    status: 'healthy',
  },
  {
    name: 'aks-prod-cluster',
    type: 'Kubernetes / AKS',
    cpu: 58,
    memOrConn: { label: 'Memory', value: 66 },
    diskOrStorage: { label: 'Pods 42/60', value: 70 },
    network: '61 Mbps',
    instances: '6 nodes',
    region: 'East US',
    status: 'healthy',
  },
  {
    name: 'onprem-winsrv-04',
    type: 'On-Premises Windows Server',
    cpu: 47,
    memOrConn: { label: 'Memory', value: 55 },
    diskOrStorage: { label: 'Disk', value: 71 },
    instances: '1',
    region: 'On-Premises Datacenter',
    status: 'healthy',
  },
  {
    name: 'integration-worker-01',
    type: 'Integration Worker',
    cpu: 39,
    memOrConn: { label: 'Memory', value: 44 },
    diskOrStorage: { label: 'Queue Depth', value: 12 },
    instances: '2',
    region: 'East US',
    status: 'healthy',
  },
]

export interface KqlQuery {
  title: string
  description: string
  query: string
  columns: string[]
  rows: string[][]
}

export const kqlQueries: KqlQuery[] = [
  {
    title: 'Request volume & error rate by operation',
    description: '15-minute bins across all application requests, last 24 hours.',
    query: `AppRequests
| where TimeGenerated > ago(24h)
| summarize
    Requests = count(),
    AvgDurationMs = avg(DurationMs),
    ErrorRate = 100.0 * countif(Success == false) / count()
    by bin(TimeGenerated, 15m), OperationName
| order by TimeGenerated desc`,
    columns: ['TimeGenerated', 'OperationName', 'Requests', 'AvgDurationMs', 'ErrorRate'],
    rows: [
      ['12:45', 'POST /api/payments', '142', '810', '5.6%'],
      ['12:45', 'POST /api/auth/login', '610', '190', '0.6%'],
      ['12:45', 'GET /api/customers', '388', '242', '1.0%'],
      ['12:30', 'POST /api/payments', '138', '760', '5.1%'],
      ['12:30', 'GET /api/reports', '94', '505', '2.0%'],
    ],
  },
  {
    title: 'Exception clusters in the last hour',
    description: 'Grouped by problem signature, filtered to recurring exceptions.',
    query: `AppExceptions
| where TimeGenerated > ago(1h)
| summarize ExceptionCount = count()
    by ProblemId, OuterMessage
| where ExceptionCount >= 5
| order by ExceptionCount desc`,
    columns: ['ProblemId', 'OuterMessage', 'ExceptionCount'],
    rows: [
      ['PaymentProvider.TimeoutException', 'The operation has timed out contacting the payment provider.', '47'],
      ['Http.BadGatewayException', 'Upstream payment provider returned HTTP 504.', '31'],
      ['Sql.TransientConnectionException', 'A transient connection error occurred establishing SQL connection.', '6'],
    ],
  },
]

export type LogSeverity = 'INFO' | 'WARN' | 'ERROR'

export interface LogEntry {
  timestamp: string
  severity: LogSeverity
  resource: string
  service: string
  message: string
  correlationId: string
}

export const logStream: LogEntry[] = [
  { timestamp: '12:40:51', severity: 'INFO', resource: 'aks-prod-cluster', service: 'integration-worker', message: 'Batch sync completed for 1,204 records', correlationId: 'a3f2-88c1' },
  { timestamp: '12:41:03', severity: 'INFO', resource: 'az-prod-web-01', service: 'identity-api', message: 'Token refresh completed', correlationId: 'e01a-14bd' },
  { timestamp: '12:41:18', severity: 'WARN', resource: 'az-prod-web-02', service: 'payment-api', message: 'Dependency timeout after 3000ms', correlationId: 'b7c4-902f' },
  { timestamp: '12:41:23', severity: 'ERROR', resource: 'az-prod-web-02', service: 'payment-api', message: 'Payment provider returned HTTP 504', correlationId: 'b7c4-902f' },
  { timestamp: '12:41:40', severity: 'ERROR', resource: 'az-prod-web-02', service: 'payment-api', message: 'Payment provider returned HTTP 504', correlationId: 'c9e0-115a' },
  { timestamp: '12:42:03', severity: 'INFO', resource: 'az-prod-web-01', service: 'identity-api', message: 'Token refresh completed', correlationId: 'f4d2-7731' },
  { timestamp: '12:42:17', severity: 'WARN', resource: 'az-prod-web-02', service: 'infrastructure', message: 'CPU threshold exceeded: 82%', correlationId: 'd110-4c8e' },
  { timestamp: '12:42:35', severity: 'WARN', resource: 'aks-prod-cluster', service: 'notification-service', message: 'Message queue depth above 500', correlationId: '77a9-2f0b' },
  { timestamp: '12:43:02', severity: 'ERROR', resource: 'az-prod-web-02', service: 'payment-api', message: 'Circuit breaker opened for outbound payment connection pool', correlationId: 'b7c4-902f' },
  { timestamp: '12:43:19', severity: 'INFO', resource: 'sql-prod-primary', service: 'reporting-api', message: 'Nightly aggregation job started', correlationId: '90ff-6ab2' },
  { timestamp: '12:43:44', severity: 'WARN', resource: 'az-prod-web-01', service: 'customer-portal', message: 'Upstream response time above 400ms threshold', correlationId: 'e6b3-501c' },
  { timestamp: '12:44:12', severity: 'ERROR', resource: 'az-prod-web-02', service: 'payment-api', message: 'Payment provider returned HTTP 504', correlationId: 'c9e0-115a' },
  { timestamp: '12:44:38', severity: 'INFO', resource: 'onprem-winsrv-04', service: 'integration-worker', message: 'Scheduled connector heartbeat OK', correlationId: '2b81-99d4' },
  { timestamp: '12:45:02', severity: 'WARN', resource: 'az-prod-web-02', service: 'payment-api', message: 'Retry limit reached for outbound request', correlationId: 'b7c4-902f' },
]

export type IncidentSeverity = 'P1' | 'P2' | 'P3' | 'P4'
export type IncidentStatus = 'Investigating' | 'Mitigating' | 'Monitoring' | 'Assigned' | 'Resolved'
export type SlaState = 'Breached' | 'At Risk' | 'Within SLA' | 'Met'

export interface Incident {
  id: string
  summary: string
  severity: IncidentSeverity
  service: string
  status: IncidentStatus
  team: string
  duration: string
  sla: SlaState
}

export const incidents: Incident[] = [
  { id: 'INC-10482', summary: 'Payment API latency above SLA', severity: 'P1', service: 'Payment Gateway', status: 'Investigating', team: 'Platform Operations', duration: '28m', sla: 'Breached' },
  { id: 'INC-10480', summary: 'Payment gateway error rate above threshold', severity: 'P1', service: 'Payment Gateway', status: 'Investigating', team: 'Platform Operations', duration: '22m', sla: 'Breached' },
  { id: 'INC-10477', summary: 'VM CPU sustained above 80% (az-prod-web-02)', severity: 'P2', service: 'Azure App Service', status: 'Mitigating', team: 'Cloud Infrastructure', duration: '46m', sla: 'At Risk' },
  { id: 'INC-10475', summary: 'Customer Portal degraded performance', severity: 'P2', service: 'Customer Portal', status: 'Monitoring', team: 'Application Support', duration: '31m', sla: 'At Risk' },
  { id: 'INC-10471', summary: 'Notification delivery delays', severity: 'P3', service: 'Notification Service', status: 'Investigating', team: 'Application Support', duration: '1h 12m', sla: 'Within SLA' },
  { id: 'INC-10468', summary: 'Reporting API elevated latency', severity: 'P3', service: 'Reporting API', status: 'Monitoring', team: 'Application Support', duration: '2h 05m', sla: 'Within SLA' },
  { id: 'INC-10463', summary: 'Intermittent AKS pod restarts', severity: 'P3', service: 'Integration Worker', status: 'Assigned', team: 'Cloud Infrastructure', duration: '3h 40m', sla: 'Within SLA' },
  { id: 'INC-10461', summary: 'Nightly reporting job failed', severity: 'P3', service: 'Reporting API', status: 'Resolved', team: 'Application Support', duration: '6h 10m', sla: 'Met' },
  { id: 'INC-10455', summary: 'SSL certificate renewal reminder', severity: 'P4', service: 'Customer Portal', status: 'Resolved', team: 'Cloud Infrastructure', duration: '1d 02h', sla: 'Met' },
]

export const incidentSummary = { mtta: '6m', mttr: '41m' }

export interface AiInsight {
  title: string
  detail: string
  signals: string[]
  confidence: 'High' | 'Medium' | 'Low'
  recommendation: string
}

export const aiInsights: AiInsight[] = [
  {
    title: 'Payment API latency is 2.8× above the 7-day baseline',
    detail: 'Simulated AIOps correlation across APM, dependency, and infrastructure telemetry.',
    signals: ['API response time increase', 'External dependency timeout rate', 'HTTP 5xx increase'],
    confidence: 'High',
    recommendation: 'Review payment provider dependency and outbound connection pool.',
  },
  {
    title: 'az-prod-web-02 CPU usage is trending above normal operating baseline',
    detail: 'Simulated AIOps correlation between infrastructure metrics and recent deployment window.',
    signals: ['Sustained CPU above 80% for 45+ minutes', 'Request queue length increase', 'No corresponding traffic spike'],
    confidence: 'Medium',
    recommendation: 'Validate worker process health and confirm no runaway background job.',
  },
]

export interface DependencyNode {
  name: string
  status: HealthStatus
}

export interface DependencyChain {
  label: string
  highlighted?: boolean
  nodes: DependencyNode[]
}

export const dependencyChains: DependencyChain[] = [
  {
    label: 'Customer identity path',
    nodes: [
      { name: 'Customer Portal', status: 'warning' },
      { name: 'Identity API', status: 'healthy' },
      { name: 'Customer API', status: 'healthy' },
    ],
  },
  {
    label: 'Payment path — active incident',
    highlighted: true,
    nodes: [
      { name: 'Customer Portal', status: 'warning' },
      { name: 'Payment API', status: 'critical' },
      { name: 'External Payment Provider', status: 'critical' },
    ],
  },
  {
    label: 'Payment data path',
    nodes: [
      { name: 'Payment API', status: 'critical' },
      { name: 'SQL Primary', status: 'healthy' },
    ],
  },
  {
    label: 'Notification path',
    nodes: [
      { name: 'Notification Service', status: 'warning' },
      { name: 'Email Provider', status: 'healthy' },
    ],
  },
]

export const remediationSteps = [
  'Validate process utilization',
  'Restart unhealthy worker if threshold is met',
  'Verify service health',
  'Re-check CPU after 3 minutes',
  'Escalate if threshold remains exceeded',
]

export const ansiblePlaybook = `- name: Restart application worker
  hosts: app_servers
  tasks:
    - name: Restart worker service
      ansible.builtin.service:
        name: app-worker
        state: restarted`

export type AlertState = 'Active' | 'Muted'

export interface AlertRule {
  name: string
  condition: string
  severity: 'Critical' | 'High' | 'Medium' | 'Low'
  channel: string
  state: AlertState
}

export const alertRules: AlertRule[] = [
  { name: 'API High Error Rate', condition: 'Error rate > 3% for 5 min', severity: 'Critical', channel: 'Pager / Teams', state: 'Active' },
  { name: 'VM CPU High', condition: 'CPU > 85% for 10 min', severity: 'High', channel: 'Teams / Email', state: 'Active' },
  { name: 'SQL Storage Warning', condition: 'Storage > 80%', severity: 'Medium', channel: 'Email', state: 'Active' },
  { name: 'Service Availability', condition: 'Availability < 99.9%', severity: 'Critical', channel: 'Pager', state: 'Active' },
  { name: 'Nightly Batch Job Failure', condition: 'Job status = Failed', severity: 'Low', channel: 'Email', state: 'Muted' },
]

export const architecturePrinciples = [
  'Centralized telemetry across cloud and on-premises environments',
  'Metrics, logs, traces, and events correlated through common service identifiers',
  'Alerting based on actionable service impact rather than raw infrastructure noise',
  'ITSM integration for incident ownership and SLA visibility',
  'Automated remediation for repeatable low-risk operational events',
  'Dashboards designed for both executive health visibility and technical investigation',
]

export const architectureLayers = [
  {
    title: 'Sources',
    items: ['Applications', 'APIs', 'Background Workers', 'Databases', 'Cloud Infrastructure', 'On-Premises Infrastructure', 'External Services'],
  },
  {
    title: 'Telemetry Collection',
    items: ['Metrics', 'Logs', 'Traces', 'Events'],
  },
  {
    title: 'Central Analysis',
    items: ['Azure Monitor (concept)', 'Log Analytics (concept)', 'KQL', 'APM'],
  },
  {
    title: 'Visualization',
    items: ['Grafana-style dashboards', 'Service health dashboards'],
  },
  {
    title: 'Operations',
    items: ['ServiceNow ITOM (concept)', 'Incident Management', 'AIOps Correlation (simulation)', 'Ansible Remediation (concept)', 'Teams / Pager / Email Notifications'],
  },
]

// ─── Backend service telemetry ───

export interface BackendService {
  name: string
  role: string
  status: HealthStatus
  metricLabel: string
  metricValue: string
  secondaryLabel: string
  secondaryValue: string
  note: string
}

export const backendServices: BackendService[] = [
  {
    name: 'Authentication API',
    role: 'Login, token issuance, session validation',
    status: 'healthy',
    metricLabel: 'Requests/min',
    metricValue: '812',
    secondaryLabel: 'Avg Latency',
    secondaryValue: '96ms',
    note: 'No active alerts',
  },
  {
    name: 'Customer API',
    role: 'Customer profile and account data',
    status: 'healthy',
    metricLabel: 'Requests/min',
    metricValue: '674',
    secondaryLabel: 'Avg Latency',
    secondaryValue: '118ms',
    note: 'No active alerts',
  },
  {
    name: 'Payments API',
    role: 'Payment intent creation and provider handoff',
    status: 'critical',
    metricLabel: 'Requests/min',
    metricValue: '426',
    secondaryLabel: 'Avg Latency',
    secondaryValue: '840ms',
    note: 'Elevated errors tied to external payment provider timeout — see INC-10482',
  },
  {
    name: 'Notification Worker',
    role: 'Email and SMS delivery processing',
    status: 'warning',
    metricLabel: 'Jobs/min',
    metricValue: '118',
    secondaryLabel: 'Queue Depth',
    secondaryValue: '540',
    note: 'Delivery delayed, queue depth rising',
  },
  {
    name: 'Reporting API',
    role: 'Nightly aggregation and report generation',
    status: 'warning',
    metricLabel: 'Requests/min',
    metricValue: '62',
    secondaryLabel: 'Avg Latency',
    secondaryValue: '510ms',
    note: 'Elevated latency on nightly aggregation window',
  },
  {
    name: 'Integration Worker',
    role: 'CRM and third-party synchronization jobs',
    status: 'healthy',
    metricLabel: 'Jobs/min',
    metricValue: '34',
    secondaryLabel: 'Avg Duration',
    secondaryValue: '240ms',
    note: 'No active alerts',
  },
  {
    name: 'Background Job Processor',
    role: 'Scheduled and retry job execution',
    status: 'healthy',
    metricLabel: 'Queue Depth',
    metricValue: '12',
    secondaryLabel: 'Success Rate',
    secondaryValue: '99.6%',
    note: 'Last cycle completed successfully',
  },
]

// ─── Database health ───

export interface DatabaseHealth {
  name: string
  status: HealthStatus
  connectionUtilizationPct: number
  queryLatencyMsAvg: number
  slowQueryCount: number
  storageUtilizationPct: number
  replicationStatus: string
  backupStatus: string
  activeSessions: number
  recentAlerts: string[]
}

export const databaseHealth: DatabaseHealth = {
  name: 'sql-prod-primary',
  status: 'healthy',
  connectionUtilizationPct: 82,
  queryLatencyMsAvg: 8,
  slowQueryCount: 14,
  storageUtilizationPct: 76,
  replicationStatus: 'Replica in sync — 0.2s lag',
  backupStatus: 'Last backup successful, 3 hours ago',
  activeSessions: 214,
  recentAlerts: [
    'Connection pool utilization exceeded 80% during payment provider retry storm (auto-recovered)',
    'Slow query count elevated on the payments transaction table over the last hour',
  ],
}

// ─── API observability ───

export interface ApiObservability {
  requestsPerMinute: number
  avgLatencyMs: number
  p95Ms: number
  p99Ms: number
  http4xxRatePct: number
  http5xxRatePct: number
  dependencyLatencyMs: number
  timeoutRatePct: number
}

export const apiObservability: ApiObservability = {
  requestsPerMinute: 2840,
  avgLatencyMs: 312,
  p95Ms: 890,
  p99Ms: 1900,
  http4xxRatePct: 1.4,
  http5xxRatePct: 2.6,
  dependencyLatencyMs: 780,
  timeoutRatePct: 3.1,
}

// ─── Integration monitoring ───

export interface ExternalDependency {
  name: string
  status: HealthStatus
}

export interface IntegrationMonitoring {
  webhookDeliveryHealthPct: number
  failedAutomationJobs: number
  retryQueueDepth: number
  crmSyncStatus: HealthStatus
  externalApiDependencyHealth: ExternalDependency[]
  processingBacklog: number
  lastSuccessfulSync: string
}

export const integrationMonitoring: IntegrationMonitoring = {
  webhookDeliveryHealthPct: 94.2,
  failedAutomationJobs: 18,
  retryQueueDepth: 47,
  crmSyncStatus: 'warning',
  externalApiDependencyHealth: [
    { name: 'Payment Provider API', status: 'critical' },
    { name: 'CRM Platform API', status: 'warning' },
    { name: 'Email Delivery Provider', status: 'healthy' },
    { name: 'SMS Delivery Provider', status: 'healthy' },
  ],
  processingBacklog: 312,
  lastSuccessfulSync: '12:38:41 UTC (9 minutes ago)',
}

// ─── Application reliability ───

export interface ApplicationReliability {
  successRatePct: number
  failedRatePct: number
  backgroundJobHealth: HealthStatus
  queueDepth: number
  retryCount: number
  recentDeployment: { version: string; status: string; time: string }
}

export const applicationReliability: ApplicationReliability = {
  successRatePct: 98.2,
  failedRatePct: 1.8,
  backgroundJobHealth: 'warning',
  queueDepth: 540,
  retryCount: 812,
  recentDeployment: { version: 'v2026.08.17-3', status: 'Successful', time: 'Aug 17, 2026 · 21:14 UTC' },
}

// ─── Security and access monitoring concepts ───
// Operational observability only. Not a penetration testing or security assessment demo.

export interface SecurityMetric {
  label: string
  value: string
  status: HealthStatus
}

export const securityMonitoring: SecurityMetric[] = [
  { label: 'Authentication failure spike', value: '3.2× baseline over the last 30 minutes', status: 'warning' },
  { label: 'Authorization denial count', value: '46 denials in the last hour', status: 'healthy' },
  { label: 'Unusual login activity', value: 'No anomalies detected', status: 'healthy' },
  { label: 'API rate limit events', value: '112 requests throttled in the last hour', status: 'healthy' },
  { label: 'Role permission errors', value: '9 denied writes at expected role boundaries', status: 'healthy' },
]
