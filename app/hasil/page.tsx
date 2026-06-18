'use client'

import { useState, useEffect } from 'react'
import Card from '@/components/Card'
import Table from '@/components/Table'
import { useData } from '@/hooks/useData'
import { hitungSAWDinamis } from '@/lib/saw'
import { NilaiNormalisasi } from '@/types'
import { Trophy } from 'lucide-react'

export default function HasilPage() {
  const { kriteria, alternatif, isLoaded } = useData()
  const [ranking, setRanking] = useState<NilaiNormalisasi[]>([])

  useEffect(() => {
    if (isLoaded && kriteria.length && alternatif.length) {
      setRanking(hitungSAWDinamis(kriteria, alternatif))
    }
  }, [isLoaded, kriteria, alternatif])

  if (!isLoaded) {
    return <div className="flex justify-center items-center h-64">Memuat data...</div>
  }

  if (ranking.length === 0 && kriteria.length > 0) {
    return <div className="text-warning p-4 text-center">Tidak dapat menghitung ranking. Pastikan kriteria memiliki nama yang sesuai (rank, gol, kebobolan, prestasi).</div>
  }

  const terbaik = ranking[0]

  const rankingColumns = [
    {
      key: 'peringkat',
      label: 'Peringkat',
      render: (_: any, __: any, idx: number) => {
        const isTop = idx === 0
        return (
          <span className={`inline-flex items-center justify-center w-6 h-6 rounded text-xs font-medium ${
            isTop ? 'bg-warning/20 text-warning border border-warning/40' : 'bg-surface text-muted border border-border'
          }`}>
            {idx + 1}
          </span>
        )
      },
    },
    { key: 'nama', label: 'Negara' },
    {
      key: 'skor',
      label: 'Skor akhir',
      render: (v: number) => <span className="font-mono text-sm">{v.toFixed(5)}</span>
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading">Hasil & ranking</h1>
        <p className="subheading mt-1">
          Peringkat akhir negara terbaik berdasarkan metode SAW.
        </p>
      </div>

      {terbaik && (
        <div className="glass-card flex items-center gap-4 p-5 border-l-4 border-accent">
          <div className="flex items-center justify-center w-10 h-10 rounded-md bg-accent/20 text-accent">
            <Trophy size={20} />
          </div>
          <div>
            <p className="text-xs text-muted mb-0.5">Alternatif terbaik</p>
            <p className="text-xl font-semibold text-white">{terbaik.nama}</p>
            <p className="text-xs text-secondary font-mono mt-0.5">
              Skor: {terbaik.skor.toFixed(5)}
            </p>
          </div>
        </div>
      )}

      <Card title="Ranking lengkap">
        {ranking.length > 0 ? (
          <Table columns={rankingColumns} data={ranking} />
        ) : (
          <p className="text-muted">Tidak ada data ranking.</p>
        )}
      </Card>
    </div>
  )
}