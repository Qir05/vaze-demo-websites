import { ansiblePlaybook, remediationSteps } from '../../data/observability-data'
import { Badge } from './StatusBadge'

export function AutomationPanel() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="rounded-lg border border-white/8 bg-white/[0.03] p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-semibold text-white">High CPU Remediation</h3>
          <Badge tone="healthy">Last run: Successful</Badge>
        </div>

        <dl className="grid grid-cols-2 gap-3 mb-4 text-xs">
          <div>
            <dt className="text-slate-500 uppercase tracking-wide text-[10px] mb-0.5">Trigger</dt>
            <dd className="text-slate-200 font-mono">CPU &gt; 85% for 10 minutes</dd>
          </div>
          <div>
            <dt className="text-slate-500 uppercase tracking-wide text-[10px] mb-0.5">Action</dt>
            <dd className="text-slate-200">Run Ansible remediation playbook</dd>
          </div>
        </dl>

        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
          Steps
        </div>
        <ol className="space-y-1.5">
          {remediationSteps.map((step, i) => (
            <li key={step} className="text-xs text-slate-300 flex items-start gap-2">
              <span className="text-slate-600 font-mono shrink-0">{i + 1}.</span> {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-lg border border-white/8 overflow-hidden flex flex-col">
        <div className="bg-white/[0.03] px-4 py-2.5 border-b border-white/8 flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-300">Illustrative Ansible Playbook</span>
          <span className="text-[10px] text-slate-600 font-mono">remediate-cpu.yml</span>
        </div>
        <pre className="bg-slate-950/60 px-4 py-3 overflow-x-auto text-xs leading-relaxed font-mono text-slate-300 flex-1">
          <code>{ansiblePlaybook}</code>
        </pre>
      </div>
    </div>
  )
}
