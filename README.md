# FluxRecon — Self-Practice Dashboard

A fully wired analytics dashboard to learn the structure, flow, and working of a modern React stack.

---

## 🗂️ Project Structure

```
src/
├── main.jsx              ← React entry point, mounts <App />
├── App.jsx               ← Sets up BrowserRouter + Routes
├── index.css             ← Design tokens (CSS vars) + global styles
│
├── store/
│   └── useAppStore.js    ← Zustand global state (toasts, stats, UI)
│
├── services/
│   └── api.js            ← Axios instance + all API functions
│
├── hooks/
│   ├── useUsers.js       ← Fetches users from API, returns {data, loading, error}
│   └── useDashboard.js   ← Generates chart data, simulates API
│
├── components/
│   ├── layout/
│   │   ├── AppShell.jsx  ← Sidebar + Topbar wrapper, renders <Outlet />
│   │   ├── Sidebar.jsx   ← NavLinks with active state via React Router
│   │   └── Topbar.jsx    ← Page title + action buttons
│   ├── ui/
│   │   ├── StatCard.jsx  ← Reusable KPI card with animation
│   │   └── ToastContainer.jsx ← Reads Zustand toasts, renders with Framer Motion
│   ├── charts/
│   │   ├── RevenueChart.jsx ← Recharts AreaChart
│   │   └── TrafficChart.jsx ← Recharts PieChart (donut)
│   └── table/
│       └── UsersTable.jsx ← TanStack Table with sort, filter, pagination
│
├── pages/
│   ├── DashboardPage.jsx  ← Overview: stats + charts
│   ├── UsersPage.jsx      ← Users table with live API data
│   ├── AnalyticsPage.jsx  ← Bar charts + metric cards
│   └── SettingsPage.jsx   ← Controlled form + toggles + Zustand
│
└── utils/
    └── helpers.js         ← Pure utility functions
```

---

## 🔄 Data Flow

```
API Call (Axios)
    ↓
Custom Hook (useUsers / useDashboard)
    ↓  returns { data, loading, error }
Page Component
    ↓  passes data as props
UI Component (table / chart / card)
    ↓
User Interaction
    ↓
Zustand Action (addToast, etc.)
    ↓
Re-render only affected components
```

---

## 📦 Each Library — What & Why

| Library | Role | Key API used |
|---|---|---|
| **React Router DOM** | Client-side routing | `<BrowserRouter>`, `<Routes>`, `<Route>`, `<Outlet>`, `NavLink`, `useLocation` |
| **Zustand** | Global state | `create()`, slice selector `useStore(s => s.x)` |
| **Axios** | HTTP client | `axios.create()`, interceptors, `.get()/.post()` |
| **Recharts** | SVG charts | `AreaChart`, `BarChart`, `PieChart`, `ResponsiveContainer` |
| **TanStack Table** | Headless table | `useReactTable`, `getCoreRowModel`, `getSortedRowModel`, `flexRender` |
| **Framer Motion** | Animation | `motion.div`, `AnimatePresence`, `layout` prop |
| **date-fns** | Date utils | `format()`, `subDays()` |
| **Lucide React** | Icons | `<Search />`, `<Users />`, etc. |

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Visit http://localhost:5173

---

## 🧠 Key Concepts to Practise

1. **Routing** — Add a new page: create `src/pages/NewPage.jsx`, add `<Route>` in `App.jsx`, add `NavLink` in `Sidebar.jsx`
2. **Zustand** — Add a new slice to `useAppStore.js` and consume it in a component
3. **Custom Hook** — Wrap any `useEffect + useState` pattern into a `use*.js` hook
4. **Axios Interceptors** — Add error handling or auth token injection in `services/api.js`
5. **TanStack Table** — Add a new column to `COLUMNS` in `UsersTable.jsx`
6. **Recharts** — Swap `AreaChart` to `LineChart` in `RevenueChart.jsx`
