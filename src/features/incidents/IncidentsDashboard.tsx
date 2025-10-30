import useIncidents from './useIncidents'
import VirtualizedList from './VirtualizedList'
import { FiltersBar, IncidentRow, TableHeader } from './IncidentsTableBits'
import { useRef } from 'react';

export default function IncidentsDashboard() {
    const { state, items, setFilters, acknowledge, resolve } = useIncidents()
    const latestIdRef = useRef<string | null>(null);

    return (
        <section className="card" style={{ padding: 16 }}>
            <div className="space-y">
                <FiltersBar allItems={state.items} value={state.filters} onChange={setFilters} />

                {state.loading && <div className="loading">Loading incidents…</div>}
                {state.error && <div className="error">Failed to load: {state.error}</div>}

                <div className="card" style={{ overflow: 'hidden' }}>
                    <TableHeader />
                    <div className="mobileHeaderHint">
                        Showing {items.length} incidents
                    </div>

                    <VirtualizedList
                        items={items}
                        rowHeight={72}
                        renderRow={(item) => (
                            <IncidentRow
                                item={item}
                                busy={!!state.pending.get(item.id)}
                                onAck={acknowledge}
                                onResolve={resolve}
                                isNew={item.id === latestIdRef?.current}
                            />
                        )}
                        ariaLabel="Incidents table"
                    />
                    {!state.loading && items.length === 0 && <div className="empty">No incidents match current filters.</div>}
                </div>
            </div>
        </section>
    )
}
