import { useEffect, useMemo, useReducer, useRef } from 'react'
import { listIncidents, updateIncident } from '../../core/incidents.api'
import { connectRealtime } from '../../core/incidents.realtime'
import { initialState, reducer, type State } from '../../core/incidents.store'
import type { Incident } from '../../core/incidents.types'

export default function useIncidents() {
    const [state, dispatch] = useReducer(reducer, initialState)
    const latestIdRef = useRef<string | null>(null);

    useEffect(() => {
        if (latestIdRef.current) {
            const id = latestIdRef.current
            const timer = setTimeout(() => {
                if (latestIdRef.current === id) latestIdRef.current = null
            }, 600)
            return () => clearTimeout(timer)
        }
    }, [state.items])


    useEffect(() => {
        let alive = true
        const fetchNow = async () => {
            dispatch({ type: 'LOAD_START' })
            try {
                const items = await listIncidents()
                if (!alive) return
                dispatch({ type: 'LOAD_SUCCESS', items })
            } catch (e: any) {
                if (!alive) return
                dispatch({ type: 'LOAD_ERROR', error: e?.message || String(e) })
            }
        }
        fetchNow()
        const poll = setInterval(fetchNow, 10_000)
        return () => { alive = false; clearInterval(poll) }
    }, [])

    useEffect(() => {
        const disconnect = connectRealtime((msg) => {
            if (msg.type === 'UPSERT') dispatch({ type: 'UPSERT', item: msg.incident })
            else dispatch({ type: 'BULK', items: msg.incidents })
        })
        return disconnect
    }, [])

    const act = async (id: string, patch: Partial<Incident>) => {
        const prev = state.items.find(i => i.id === id)
        if (!prev) return
        const optimistic = { ...prev, ...patch, updatedAt: new Date().toISOString() }
        dispatch({ type: 'PENDING_ADD', id, meta: { patch, prev } })
        dispatch({ type: 'UPSERT', item: optimistic })
        try {
            const saved = await updateIncident(id, patch)
            dispatch({ type: 'UPSERT', item: saved })
        } catch (e) {
            dispatch({ type: 'UPSERT', item: prev })
        } finally {
            dispatch({ type: 'PENDING_CLEAR', id })
        }
    }

    const acknowledge = (id: string) => act(id, { status: 'ACKNOWLEDGED' })
    const resolve = (id: string) => act(id, { status: 'RESOLVED' })
    const setFilters = (patch: Partial<State['filters']>) => dispatch({ type: 'SET_FILTERS', patch })

    const items = useMemo(() => {
        const { severity, service, status, q } = state.filters
        const qq = q.trim().toLowerCase()
        return state.items.filter(i =>
            (severity === 'ALL' || i.severity === severity) &&
            (service === 'ALL' || i.service === service) &&
            (status === 'ALL' || i.status === status) &&
            (!qq || (i.title + i.owner + i.service).toLowerCase().includes(qq))
        )
    }, [state.items, state.filters])

    return { state, items, setFilters, acknowledge, resolve }
}
