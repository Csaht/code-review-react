// ─────────────────────────────────────────────────────────────────────────────
// components/table/UsersTable.jsx
//
// CONCEPT: @tanstack/react-table is headless — it gives you state + helpers,
// you own the markup. This separates logic from rendering perfectly.
//
// Key API:
//   useReactTable() → table instance
//   table.getHeaderGroups() → column headers
//   table.getRowModel().rows → actual data rows
// ─────────────────────────────────────────────────────────────────────────────
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table'
import { useState, useMemo } from 'react'
import { format } from 'date-fns'
import { ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react'

const col = createColumnHelper()

const COLUMNS = [
  col.accessor('name', {
    header: 'Name',
    cell: info => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 30, height: 30, borderRadius: '50%',
          background: `hsl(${info.row.original.id * 37}deg 60% 60%)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 11, fontWeight: 700, flexShrink: 0
        }}>
          {info.getValue().split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <div style={{ fontWeight: 600 }}>{info.getValue()}</div>
          <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
            {info.row.original.email}
          </div>
        </div>
      </div>
    ),
  }),
  col.accessor('role', {
    header: 'Role',
    cell: info => {
      const role = info.getValue()
      const cls = { Admin: 'badge-blue', Editor: 'badge-amber', Viewer: 'badge-green' }[role] ?? 'badge-blue'
      return <span className={`badge ${cls}`}>{role}</span>
    }
  }),
  col.accessor('status', {
    header: 'Status',
    cell: info => (
      <span className={`badge ${info.getValue() === 'active' ? 'badge-green' : 'badge-red'}`}>
        {info.getValue()}
      </span>
    ),
  }),
  col.accessor('joined', {
    header: 'Joined',
    cell: info => format(new Date(info.getValue()), 'MMM d, yyyy'),
  }),
  col.accessor('revenue', {
    header: 'Revenue',
    cell: info => <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>${Number(info.getValue()).toLocaleString()}</span>,
  }),
  col.accessor('address.city', {
    header: 'City',
    cell: info => info.getValue(),
  }),
]

function SortIcon({ col }) {
  const sorted = col.getIsSorted()
  if (!sorted) return <ArrowUpDown size={12} style={{ opacity: 0.4 }} />
  return sorted === 'asc'
    ? <ArrowUp   size={12} style={{ color: 'var(--color-accent)' }} />
    : <ArrowDown size={12} style={{ color: 'var(--color-accent)' }} />
}

export default function UsersTable({ data, globalFilter, setGlobalFilter }) {
  const [sorting, setSorting] = useState([])

  const table = useReactTable({
    data,
    columns: COLUMNS,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel:       getCoreRowModel(),
    getSortedRowModel:     getSortedRowModel(),
    getFilteredRowModel:   getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 6 } },
  })

  return (
    <div>
      <div className="table-wrapper">
        <table>
          <thead>
            {table.getHeaderGroups().map(hg => (
              <tr key={hg.id}>
                {hg.headers.map(h => (
                  <th key={h.id} onClick={h.column.getToggleSortingHandler()}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      {flexRender(h.column.columnDef.header, h.getContext())}
                      <SortIcon col={h.column} />
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr key={row.id}>
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop: 14 }}>
        <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
          {table.getFilteredRowModel().rows.length} total users &nbsp;·&nbsp;
          Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            className="btn btn-secondary"
            style={{ padding: '6px 10px' }}
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft size={14} />
          </button>
          <button
            className="btn btn-secondary"
            style={{ padding: '6px 10px' }}
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
