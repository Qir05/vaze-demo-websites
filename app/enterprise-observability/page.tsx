import type { Metadata } from 'next'
import { DemoNav } from '../components/DemoNav'
import { DashboardHeader } from '../components/observability/DashboardHeader'
import { MetricCard } from '../components/observability/MetricCard'
import { Panel } from '../components/observability/Panel'
import { ServiceHealthTable } from '../components/observability/ServiceHealthTable'
import { BackendServicesPanel } from '../components/observability/BackendServicesPanel'
import { APMChart } from '../components/observability/APMChart'
import { EndpointTable } from '../components/observability/EndpointTable'
import { ApiObservabilityPanel } from '../components/observability/ApiObservabilityPanel'
import { InfrastructureGrid } from '../components/observability/InfrastructureGrid'
import { DatabaseHealthPanel } from '../components/observability/DatabaseHealthPanel'
import { IntegrationMonitoringPanel } from '../components/observability/IntegrationMonitoringPanel'
import { ApplicationReliabilityPanel } from '../components/observability/ApplicationReliabilityPanel'
import { KQLPanel } from '../components/observability/KQLPanel'
import { LogViewer } from '../components/observability/LogViewer'
import { IncidentTable } from '../components/observability/IncidentTable'
import { AIOpsPanel } from '../components/observability/AIOpsPanel'
import { SecurityMonitoringPanel } from '../components/observability/SecurityMonitoringPanel'
import { DependencyMap } from '../components/observability/DependencyMap'
import { AutomationPanel } from '../components/observability/AutomationPanel'
import { AlertRulesTable } from '../components/observability/AlertRulesTable'
import { ArchitectureDiagram } from '../components/observability/ArchitectureDiagram'
import { kpis, architecturePrinciples } from '../data/observability-data'

export const metadata: Metadata = {
  title: 'Enterprise Monitoring and Observability Architecture | Eriq Berdos',
  description:
    'Enterprise observability architecture demonstration covering application performance, service health, centralized logging, KQL analysis, incident workflows, hybrid monitoring, AIOps correlation, and automated remediation concepts.',
}

export default function EnterpriseObservabilityPage() {
  return (
    <div className="min-h-screen bg-[#060b18] text-white">
      <DemoNav siteName="Enterprise Observability" accentClass="text-cyan-300" bgClass="bg-slate-950/95" />

      <main className="pt-14 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
          <DashboardHeader />

          <section aria-labelledby="kpi-heading">
            <h2 id="kpi-heading" className="sr-only">
              Executive health summary
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {kpis.map((k) => (
                <MetricCard key={k.label} label={k.label} value={k.value} sub={k.sub} status={k.status} />
              ))}
            </div>
          </section>

          <Panel
            id="service-health"
            eyebrow="Service Health"
            title="Service Health Overview"
            description="Live status across customer-facing applications and core platform services."
          >
            <ServiceHealthTable />
          </Panel>

          <Panel
            id="backend-services"
            eyebrow="Backend Services"
            title="Backend Services and Workers"
            description="Request and job throughput for the APIs and background workers behind the customer-facing services above."
          >
            <BackendServicesPanel />
          </Panel>

          <Panel
            id="apm"
            eyebrow="APM"
            title="Application Performance Monitoring"
            description="Request volume, average response time, and P95 latency across the fleet. Rendered in a Grafana style panel layout."
          >
            <APMChart />
            <div className="mt-6 pt-5 border-t border-white/8">
              <h3 className="text-sm font-semibold text-white mb-3">Endpoint Performance</h3>
              <EndpointTable />
            </div>
          </Panel>

          <Panel
            id="api-observability"
            eyebrow="API Observability"
            title="API Observability"
            description="Fleet-wide API health: throughput, latency percentiles, error rates, and outbound dependency behavior."
          >
            <ApiObservabilityPanel />
          </Panel>

          <Panel
            id="infrastructure"
            eyebrow="Infrastructure"
            title="Infrastructure Monitoring"
            description="Hybrid environment spanning Azure compute, managed database, Kubernetes, and on-premises servers."
          >
            <InfrastructureGrid />
          </Panel>

          <Panel
            id="database-health"
            eyebrow="Database Monitoring"
            title="Database Health"
            description="Connection, query, and storage telemetry for the primary relational database."
          >
            <DatabaseHealthPanel />
          </Panel>

          <Panel
            id="integration-monitoring"
            eyebrow="Integration Monitoring"
            title="Integration and Webhook Monitoring"
            description="Delivery health for outbound webhooks, automation jobs, and external service dependencies."
          >
            <IntegrationMonitoringPanel />
          </Panel>

          <Panel
            id="application-reliability"
            eyebrow="Application Reliability"
            title="Application Reliability"
            description="Request success rate, background job health, and the most recent deployment."
          >
            <ApplicationReliabilityPanel />
          </Panel>

          <Panel
            id="log-analytics"
            eyebrow="Azure Log Analytics"
            title="Log Analytics / KQL Workspace"
            description="Azure Monitor Architecture Concept — illustrative KQL queries against application telemetry. Not connected to a live Azure workspace."
          >
            <KQLPanel />
          </Panel>

          <Panel
            id="log-stream"
            eyebrow="Centralized Logging"
            title="Centralized Log Stream"
            description="Aggregated application and infrastructure logs, correlated by request ID."
          >
            <LogViewer />
          </Panel>

          <Panel
            id="incidents"
            eyebrow="ITSM"
            title="Incident Management"
            description="ServiceNow ITOM Integration Concept — incident queue and SLA tracking modeled on ServiceNow-style ITOM workflows."
          >
            <IncidentTable />
          </Panel>

          <Panel
            id="aiops"
            eyebrow="AIOps"
            title="AIOps Insights"
            description="AIOps Correlation Simulation — demonstration correlation logic, not live model inference."
          >
            <AIOpsPanel />
          </Panel>

          <Panel
            id="security-monitoring"
            eyebrow="Security & Access"
            title="Security and Access Monitoring"
            description="Operational authentication and authorization signals, not a penetration testing report."
          >
            <SecurityMonitoringPanel />
          </Panel>

          <Panel
            id="dependency-map"
            eyebrow="Topology"
            title="Service Dependency Map"
            description="Upstream and downstream relationships between services, highlighting the current incident path."
          >
            <DependencyMap />
          </Panel>

          <Panel
            id="automation"
            eyebrow="Automation & Remediation"
            title="Automated Remediation"
            description="Illustrative Ansible-based remediation workflow for a repeatable, low-risk operational event."
          >
            <AutomationPanel />
          </Panel>

          <Panel
            id="alert-rules"
            eyebrow="Alerting"
            title="Alert Rules"
            description="Policy definitions mapping conditions to severity and notification channel."
          >
            <AlertRulesTable />
          </Panel>

          <Panel
            id="architecture"
            eyebrow="Architecture Demonstration"
            title="Technical Architecture Overview"
            description="Conceptual flow from telemetry sources through central analysis, visualization, and operational response. Architecture demonstration with simulated telemetry throughout."
          >
            <ArchitectureDiagram />
          </Panel>

          <Panel id="principles" eyebrow="Architecture" title="Architecture Principles">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {architecturePrinciples.map((p) => (
                <li key={p} className="text-sm text-slate-300 flex items-start gap-2.5">
                  <span className="text-cyan-400 font-bold shrink-0">✓</span> {p}
                </li>
              ))}
            </ul>
          </Panel>

          <Panel id="context" eyebrow="Portfolio" title="Project Context">
            <p className="text-sm text-slate-300 leading-relaxed mb-4 max-w-3xl">
              This demonstration environment illustrates how I would structure an enterprise
              monitoring and observability solution across applications, Azure resources, APIs,
              databases, and hybrid infrastructure. It covers centralized telemetry, KQL-based
              analysis, application performance monitoring, service health, alerting, incident
              workflows, AIOps-style correlation, and automated remediation concepts.
            </p>
            <dl className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
              <div className="flex items-center gap-2">
                <dt className="text-slate-500">Environment:</dt>
                <dd className="text-white font-semibold">Demonstration / Portfolio</dd>
              </div>
              <div className="flex items-center gap-2">
                <dt className="text-slate-500">Data:</dt>
                <dd className="text-white font-semibold">Simulated operational telemetry</dd>
              </div>
            </dl>
          </Panel>
        </div>
      </main>
    </div>
  )
}
