'use client'
import React from 'react'

interface Column {
  key: string
  label: string
  render?: (value: any, row: any, index: number) => React.ReactNode
}

interface TableProps {
  columns: Column[]
  data: any[]
}

export default function Table({ columns, data }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-separate" style={{ borderSpacing: '0 8px' }}>
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col.key} className="text-left pb-3 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-accent)' }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={idx}
              className="transition-all duration-150 hover:translate-x-1 hover:bg-white/5"
              style={{ background: 'rgba(255,255,255,0.02)' }}
            >
              {columns.map(col => (
                <td key={col.key} className="py-3 pr-4 text-sm" style={{ color: 'var(--color-text-primary)', borderBottom: '0.5px solid var(--color-border-subtle)' }}>
                  {col.render ? col.render(row[col.key], row, idx) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}