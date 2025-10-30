import type { Incident } from './incidents.types'
import { randomMutate } from './incidents.api'

export type UpsertMsg = { type: 'UPSERT', incident: Incident }
export type BulkMsg = { type: 'BULK', incidents: Incident[] }
export type RealtimeMsg = UpsertMsg | BulkMsg

export function connectRealtime(onMessage: (m: RealtimeMsg) => void) {
    let alive = true
    const id = setInterval(() => {
        if (!alive) return
        const inc = randomMutate()
        onMessage({ type: 'UPSERT', incident: inc })
    }, 10000)

    return () => { alive = false; clearInterval(id) }
}
