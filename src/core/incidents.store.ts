import type { Incident } from './incidents.types'

export type Filters = {
    severity: 'ALL' | 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
    service: 'ALL' | string
    status: 'ALL' | 'OPEN' | 'ACKNOWLEDGED' | 'RESOLVED'
    q: string
}

export type State = {
    items: Incident[]
    loading: boolean
    error: string | null
    filters: Filters
    pending: Map<string, { patch: Partial<Incident>, prev: Incident }>
}

export const initialState: State = {
    items: [],
    loading: true,
    error: null,
    filters: { severity: 'ALL', service: 'ALL', status: 'ALL', q: '' },
    pending: new Map()
}

type Action =
    | { type: 'LOAD_START' }
    | { type: 'LOAD_SUCCESS', items: Incident[] }
    | { type: 'LOAD_ERROR', error: string }
    | { type: 'UPSERT', item: Incident }
    | { type: 'BULK', items: Incident[] }
    | { type: 'SET_FILTERS', patch: Partial<Filters> }
    | { type: 'PENDING_ADD', id: string, meta: { patch: Partial<Incident>, prev: Incident } }
    | { type: 'PENDING_CLEAR', id: string }

export function reducer(state: State, action: Action): State {
    switch (action.type) {
        case 'LOAD_START': return { ...state, loading: true, error: null }
        case 'LOAD_SUCCESS': return { ...state, loading: false, items: action.items, error: null }
        case 'LOAD_ERROR': return { ...state, loading: false, error: action.error }
        case 'UPSERT': {
            const idx = state.items.findIndex(i => i.id === action.item.id)
            const items = [...state.items]
            if (idx >= 0) items[idx] = action.item; else items.unshift(action.item)
            return { ...state, items }
        }
        case 'BULK': {
            const map = new Map(state.items.map(i => [i.id, i]))
            action.items.forEach(i => map.set(i.id, i))
            return { ...state, items: Array.from(map.values()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)) }
        }
        case 'SET_FILTERS': return { ...state, filters: { ...state.filters, ...action.patch } }
        case 'PENDING_ADD': {
            const p = new Map(state.pending); p.set(action.id, action.meta); return { ...state, pending: p }
        }
        case 'PENDING_CLEAR': {
            const p = new Map(state.pending); p.delete(action.id); return { ...state, pending: p }
        }
        default: return state
    }
}
