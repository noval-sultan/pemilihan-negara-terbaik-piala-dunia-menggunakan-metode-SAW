'use client'
import Card from '@/components/Card'
import { useData } from '@/hooks/useData'
import { Trophy, BarChart2, Shield, Star } from 'lucide-react'

function StatCard({ label, value, sub, icon: Icon, accentColor }: any) {
  return (
    <div className="glass-card p-5 transition-all duration-200 hover:scale-[1.02] hover:shadow-gold">
      <div className="flex justify-between items-start">
        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-muted)' }}>{label}</span>
        <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${accentColor}20`, border: `0.5px solid ${accentColor}60` }}>
          <Icon size={16} style={{ color: accentColor }} />
        </div>
      </div>
      <div className="mt-4">
        <p className="text-3xl font-bold text-white">{value}</p>
        <p className="text-xs mt-2" style={{ color: 'var(--color-text-muted)' }}>{sub}</p>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const { alternatif, kriteria, isLoaded } = useData()

  if (!isLoaded) {
    return <div className="flex justify-center items-center h-64">Memuat dashboard...</div>
  }

  const totalNegara = alternatif.length
  const totalKriteria = kriteria.length
  let topPrestasi = null;
if (alternatif.length > 0) {
  topPrestasi = alternatif.reduce((max, alt) => (alt.prestasi > max.prestasi ? alt : max), alternatif[0]);
}

  return (
    <div className="space-y-8">
      <div>
        <h1 className="heading text-3xl md:text-4xl">Dashboard</h1>
        <p className="subheading mt-2">Sistem pendukung keputusan pemilihan negara terbaik Piala Dunia dengan metode SAW.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total negara" value={totalNegara} sub="Alternatif peserta" icon={Trophy} accentColor="#D4AF37" />
        <StatCard label="Total kriteria" value={totalKriteria} sub="Bobot & jenis" icon={BarChart2} accentColor="#2DD4BF" />
        <StatCard label="Juara bertahan" value="Argentina" sub="Piala Dunia 2022" icon={Star} accentColor="#F59E0B" />
        {topPrestasi && (
  <StatCard 
    label="Terbanyak gelar" 
    value={topPrestasi.nama} 
    sub={`${topPrestasi.prestasi} gelar juara`} 
    icon={Shield} 
    accentColor="#E11D48" 
  />
)}
      </div>

      <Card title="Tentang metode SAW">
        <p className="text-sm md:text-base leading-relaxed">
          Simple Additive Weighting (SAW) adalah metode penjumlahan terbobot yang melakukan normalisasi matriks keputusan ke skala tertentu untuk mendapatkan nilai preferensi setiap alternatif. Metode ini cocok untuk pemilihan negara terbaik berdasarkan kriteria yang telah ditentukan.
        </p>
        <div className="mt-5 p-4 rounded-xl border" style={{ background: 'var(--color-accent-subtle)', borderColor: 'var(--color-border-default)' }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <span>→ Normalisasi matriks keputusan</span>
            <span>→ Pembobotan setiap kriteria</span>
            <span>→ Perhitungan skor preferensi</span>
            <span>→ Ranking alternatif terbaik</span>
          </div>
        </div>
      </Card>
    </div>
  )
}