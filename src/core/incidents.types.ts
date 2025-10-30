export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
export type Status = 'OPEN' | 'ACKNOWLEDGED' | 'RESOLVED'

export type Incident = {
    id: string
    title: string
    service: string
    severity: Severity
    status: Status
    owner: string
    createdAt: string
    updatedAt: string
}
