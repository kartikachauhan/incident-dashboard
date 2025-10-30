# 🧭 Real-Time Incident Management Dashboard  
_A framework-agnostic, scalable, and responsive React application for live incident monitoring._

---

## 🚀 Overview
This project simulates a **real-time incident management dashboard** for a SaaS monitoring system.  
It showcases practical UI engineering — optimized rendering, live updates, and clean component architecture.

### ✨ Key Features
- **Real-time updates** via simulated WebSocket events (can switch to actual WS).
- **Optimistic UI** for Ack/Resolve actions (instant feedback, auto-revert on failure).
- **Scalable rendering** using custom **virtualized list** (smooth for 1000+ rows).
- **Comprehensive filters** for Severity, Service, Status, and Search.
- **Responsive design** — full table on desktop, card layout on mobile.
- **Error, loading, and empty states** for resilient UX.
- **Clean, framework-agnostic architecture** (React logic can be reused in Vue/Angular).

---

## 🧠 Design Decisions

| Aspect | Choice | Reason |
|--------|---------|--------|
| **Framework** | React + Vite + TypeScript | Fast dev + easy migration to Vue/Angular (core separated). |
| **Styling** | Plain CSS variables | Keeps it lightweight and framework-agnostic. |
| **State Management** | Local reducer + custom hook | No Redux/Context overhead; clear data flow. |
| **Real-time Handling** | Simulated WebSocket + polling fallback | Demonstrates push-based updates and resilience. |
| **Performance** | Virtualized rendering | Handles 1000+ rows efficiently without DOM lag. |
| **UX** | Optimistic updates + error states | Feels instant; robust against API/network issues. |
| **Responsiveness** | Flex + grid layout | Clean card view on mobile, full table on desktop. |
| **Extensibility** | Modular feature folders | Easy to evolve into micro-frontends or shared libraries. |

---

## 🧩 How It Works

1. **Initial Fetch:** `useIncidents()` loads incidents from `incidents.api.ts`.  
2. **Realtime Stream:** `connectRealtime()` sends random updates every 2 s.  
3. **Reducer:** Keeps canonical state, merges updates, handles filters & optimistic patches.  
4. **VirtualizedList:** Renders only visible rows for high performance.  
5. **Actions:** `Ack` / `Resolve` trigger mock API and instantly update UI.  
6. **Animation:** New rows fade in smoothly for live-update feedback.

---

## ⚙️ Running Locally

```bash
npm install
npm run dev
```bash