'use client'
import { useState, useEffect } from 'react'
import Card from '@/components/Card'
import Table from '@/components/Table'
import { useData } from '@/hooks/useData'
import { hitungSAWDinamis } from '@/lib/saw'
import { NilaiNormalisasi } from '@/types'

export default function PerhitunganPage() {
  const { kriteria, alternatif, isLoaded, error } = useData()
  const [hasilNorm, setHasilNorm] = useState<NilaiNormalisasi[]>([])

  useEffect(() => {
    if (isLoaded && kriteria.length && alternatif.length) {
      const hasil = hitungSAWDinamis(kriteria, alternatif)
      setHasilNorm(hasil)
    }
  }, [isLoaded, kriteria, alternatif])

  if (error) return <div className="text-danger p-4">Error: {error}</div>
  if (!isLoaded) return <div className="flex justify-center items-center h-64">Memuat data...</div>
  if (hasilNorm.length === 0 && kriteria.length > 0) {
    return <div className="text-warning p-4">Perhitungan SAW tidak dapat dilakukan karena tidak ada kriteria yang cocok dengan data alternatif. Periksa nama kriteria (harus mengandung kata rank, gol, kebobolan, prestasi).</div>
  }

  // Kolom untuk tabel: Nama negara + setiap kriteria normalisasi + skor
  const normalisasiColumns = [
    { key: 'nama', label: 'Negara', render: (v: string) => <span className="font-medium text-white">{v}</span> },
    ...kriteria.map(k => ({
      key: `c${k.id}_norm`,
      label: `C${k.id} (${k.nama.substring(0, 12)})`,
      render: (v: number) => <span className="font-mono text-sm">{v !== undefined ? v.toFixed(4) : '-'}</span>
    })),
    { key: 'skor', label: 'Skor Vi', render: (v: number) => <span className="font-mono text-sm font-semibold text-gold">{v.toFixed(5)}</span> }
  ]

  // Ganti bagian statsData menjadi:
const statsData = kriteria.map(k => {
  const field = (() => {
    const lower = k.nama.toLowerCase()
    if (lower.includes('rank')) return 'rank'
    if (lower.includes('gol')) return 'gol'
    if (lower.includes('kebobolan')) return 'kebobolan'
    if (lower.includes('prestasi')) return 'prestasi'
    return null
  })()
  if (!field) return { label: `C${k.id}`, desc: k.nama, type: k.jenis, stat: 'Tidak dikenali' }
  const values = alternatif.map(a => a[field] as number)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const stat = k.jenis === 'benefit' ? `Max = ${max}` : `Min = ${min}`
  return { label: `C${k.id}`, desc: k.nama, type: k.jenis, stat }
})

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading">Perhitungan SAW</h1>
        <p className="subheading mt-1">Proses normalisasi dan perhitungan skor preferensi.</p>
      </div>
      <Card title="Step 1 — Nilai referensi per kriteria">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {statsData.map((s) => (
            <div key={s.label} className="p-3 rounded-md border border-border-subtle bg-white/5">
              <div className="flex justify-between items-center mb-2">
                <span className="font-mono text-sm text-accent">{s.label}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.type === 'benefit' ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}`}>
                  {s.type === 'benefit' ? 'Benefit' : 'Cost'}
                </span>
              </div>
              <p className="text-xs text-muted mb-1">{s.desc}</p>
              <p className="font-mono text-sm text-white">{s.stat}</p>
            </div>
          ))}
        </div>
      </Card>
      <Card title="Step 2 — Normalisasi matriks">
        {hasilNorm.length > 0 ? (
          <Table columns={normalisasiColumns} data={hasilNorm} />
        ) : (
          <p className="text-muted">Tidak ada data normalisasi.</p>
        )}
      </Card>
      <Card title="Step 3 — Rumus skor preferensi">
        <div className="p-4 rounded-md bg-accent/5 border border-accent/20 font-mono text-sm text-accent">
          Vi = {kriteria.map(k => `(${k.bobot.toFixed(2)} × C${k.id}<sub>norm</sub>)`).join(' + ')}
        </div>
        <p className="text-xs text-muted mt-3">Nilai Vi tertinggi menunjukkan alternatif terbaik.</p>
      </Card>
    </div>
  )
}