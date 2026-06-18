'use client'
import Card from '@/components/Card'
import Table from '@/components/Table'
import { useData } from '@/hooks/useData'

export default function KriteriaPage() {
  const { kriteria, isLoaded } = useData()

  if (!isLoaded) {
    return <div className="flex justify-center items-center h-64">Memuat data...</div>
  }

  const columns = [
    {
      key: 'id',
      label: 'ID',
      render: (v: number) => <span className="font-mono text-xs text-muted">C{v}</span>
    },
    { key: 'nama', label: 'Nama kriteria' },
    {
      key: 'bobot',
      label: 'Bobot',
      render: (v: number) => <span className="font-mono">{v.toFixed(2)}</span>
    },
    {
      key: 'jenis',
      label: 'Jenis',
      render: (v: string) => (
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${v === 'benefit' ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}`}>
          {v === 'benefit' ? 'Benefit' : 'Cost'}
        </span>
      )
    },
  ]

  const totalBobot = kriteria.reduce((s, k) => s + k.bobot, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading">Data kriteria</h1>
        <p className="subheading mt-1">Bobot dan jenis kriteria yang digunakan dalam perhitungan SAW.</p>
      </div>
      <Card title="Daftar kriteria">
        <Table columns={columns} data={kriteria} />
        <div className="mt-4 pt-3 text-xs border-t" style={{ borderColor: 'var(--color-border-subtle)' }}>
          Total bobot: <span className="font-mono font-semibold text-gold">{totalBobot.toFixed(2)}</span>
        </div>
      </Card>
    </div>
  )
}