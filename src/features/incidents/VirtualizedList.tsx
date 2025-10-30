import { useMemo, useState } from 'react'

type Props<T> = {
    items: T[]
    rowHeight?: number
    overscan?: number
    renderRow: (item: T, index: number) => React.ReactNode
    ariaLabel?: string
    height?: number
}

export default function VirtualizedList<T>({
    items, rowHeight = 70, overscan = 6, renderRow, ariaLabel, height = 520
}: Props<T>) {
    const [scrollTop, setScrollTop] = useState(0)
    const onScroll = (e: React.UIEvent<HTMLDivElement>) => setScrollTop(e.currentTarget.scrollTop)

    const { startIndex, endIndex, offsetY } = useMemo(() => {
        const start = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan)
        const end = Math.min(items.length - 1, Math.ceil((scrollTop + height) / rowHeight) + overscan)
        return { startIndex: start, endIndex: end, offsetY: start * rowHeight }
    }, [scrollTop, items.length, rowHeight, overscan, height])

    const visible = items.slice(startIndex, endIndex + 1)

    return (
        <div role="table" aria-label={ariaLabel}
            className="card" style={{ overflow: 'auto', height }} onScroll={onScroll}>
            <div style={{ height: items.length * rowHeight, position: 'relative' }}>
                <div style={{ transform: `translateY(${offsetY}px)` }}>
                    {visible.map((item, i) =>
                        <div key={(item as any).id ?? (startIndex + i)} role="row">
                            {renderRow(item, startIndex + i)}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
