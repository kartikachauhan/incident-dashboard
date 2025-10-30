import type { Incident } from './incidents.types';

let DB: Incident[] = Array.from({ length: 1200 }).map((_, i) => ({
    id: String(i + 1),
    title: `Service ${i % 12} error ${Math.floor(Math.random() * 9999)}`,
    service: `svc-${i % 8}`,
    severity: (['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'] as const)[i % 4],
    status: (['OPEN', 'ACKNOWLEDGED', 'RESOLVED'] as const)[i % 3],
    owner: ['alice', 'bob', 'charlie', 'diana'][i % 4],
    createdAt: new Date(Date.now() - Math.random() * 7 * 864e5).toISOString(),
    updatedAt: new Date(Date.now() - Math.random() * 1 * 864e5).toISOString(),
}))

export async function listIncidents(): Promise<Incident[]> {
    await delay(150)
    return [...DB].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

export async function updateIncident(id: string, patch: Partial<Incident>): Promise<Incident> {
    await delay(250)
    const idx = DB.findIndex(i => i.id === id)
    if (idx < 0) throw new Error('Not found')
    DB[idx] = { ...DB[idx], ...patch, updatedAt: new Date().toISOString() }
    return structuredClone(DB[idx])
}

function delay(ms: number) { return new Promise(r => setTimeout(r, ms)) }

export function randomMutate() {
    const idx = Math.floor(Math.random() * DB.length)
    const statuses = ['OPEN', 'ACKNOWLEDGED', 'RESOLVED'] as const
    DB[idx] = { ...DB[idx], status: statuses[Math.floor(Math.random() * 3)], updatedAt: new Date().toISOString() }
    return DB[idx]
}
