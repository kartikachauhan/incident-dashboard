import type { Filters } from '../../core/incidents.store';
import type { Incident, Severity, Status } from '../../core/incidents.types'

export function TableHeader() {
    return (
        <div className="tableHeader" role="row">
            <div className="colS">Severity</div>
            <div className="colTitle">Title</div>
            <div className="colSvc">Service</div>
            <div className="colOwner">Owner</div>
            <div className="colUpd">Updated</div>
            <div className="colAct">Actions</div>
        </div>
    )
}

export function IncidentRow({
    item, busy, onAck, onResolve, isNew = false
}: {
    item: Incident; busy: boolean; onAck: (id: string) => void; onResolve: (id: string) => void; isNew?: boolean
}) {
    return (
        <div className={`rowLine ${isNew ? "newRow" : ""}`}>
            {/* Severity */}
            <div className="cell colS">
                <span className={`badge ${item.severity}`}>{item.severity}</span>
            </div>

            {/* Title + status */}
            <div className="cell colTitle">
                <div className="titleBlock">
                    <span className="title">{item.title}</span>
                    <span className="statusTag">{item.status}</span>
                </div>

                {/* Mobile extra info */}
                <div className="mobileMeta">
                    <div><strong>Service:</strong> {item.service}</div>
                    <div><strong>Owner:</strong> {item.owner}</div>
                    <div><strong>Updated:</strong> {new Date(item.updatedAt).toLocaleString()}</div>
                </div>
            </div>

            {/* Desktop-only cells */}
            <div className="cell colSvc">{item.service}</div>
            <div className="cell colOwner">{item.owner}</div>
            <div className="cell colUpd">{new Date(item.updatedAt).toLocaleString()}</div>

            {/* Actions */}
            <div className="cell colAct">
                <div className="hstack">
                    <button className="btn" disabled={busy || item.status !== 'OPEN'} onClick={() => onAck(item.id)}>Ack</button>
                    <button className="btn danger" disabled={busy || item.status === 'RESOLVED'} onClick={() => onResolve(item.id)}>Resolve</button>
                    {busy && <span className="status">Saving…</span>}
                </div>
            </div>
        </div>
    )
}


export function FiltersBar({
    allItems, value, onChange
}: {
    allItems: Incident[]
    value: Filters
    onChange: (patch: Partial<Filters>) => void
}) {
    const services = Array.from(new Set(allItems.map(i => i.service))).sort()
    return (
        <div className="filters">
            <input className="field" placeholder="Search title / owner / service"
                value={value.q} onChange={e => onChange({ q: e.target.value })} />
            <select className="field" value={value.severity} onChange={e => onChange({ severity: e.target.value as Severity })}>
                {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select className="field" value={value.service} onChange={e => onChange({ service: e.target.value })}>
                <option value="ALL">ALL SERVICES</option>
                {services.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select className="field" value={value.status} onChange={e => onChange({ status: e.target.value as Status })}>
                {['ALL', 'OPEN', 'ACKNOWLEDGED', 'RESOLVED'].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
        </div>
    )
}
