'use client'
import Card from '@/components/Card'
import Table from '@/components/Table'
import { useData } from '@/hooks/useData'

export default function AlternatifPage() {
  const { alternatif, isLoaded } = useData()

  if (!isLoaded) {
    return <div className="flex justify-center items-center h-64">Memuat data...</div>
  }

  const columns = [
    {
      key: 'id',
      label: 'No',
      render: (_: number) => (
        <span className="font-mono text-xs text-muted">
          {String(_).padStart(2, '0')}
        </span>
      ),
    },
    { key: 'nama', label: 'Negara' },
    { key: 'rank', label: 'Rank FIFA' },
    { key: 'gol', label: 'Gol' },
    { key: 'kebobolan', label: 'Kebobolan' },
    {
      key: 'prestasi',
      label: 'Gelar juara',
      render: (val: number) => (
        <span className="inline-flex items-center gap-1">
          {val > 0 && (
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-warning" />
          )}
          {val}
        </span>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading">Data alternatif</h1>
        <p className="subheading mt-1">
          15 negara peserta dengan nilai setiap kriteria.
        </p>
      </div>

      <Card title="Daftar negara">
        <Table columns={columns} data={alternatif} />
        <p className="text-xs text-muted mt-3">
          * Data berdasarkan performa historis Piala Dunia dan peringkat FIFA.
        </p>
      </Card>
    </div>
  )
}