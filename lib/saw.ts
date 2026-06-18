import { Kriteria, Alternatif, NilaiNormalisasi } from '@/types'

// Fungsi untuk memetakan nama kriteria ke field alternatif
function mapKriteriaToField(namaKriteria: string): keyof Alternatif | null {
  const lower = namaKriteria.toLowerCase()
  if (lower.includes('rank') || lower.includes('peringkat')) return 'rank'
  if (lower.includes('gol')) return 'gol'
  if (lower.includes('kebobolan') || lower.includes('kemasukan')) return 'kebobolan'
  if (lower.includes('prestasi') || lower.includes('gelar') || lower.includes('juara')) return 'prestasi'
  return null
}

// Fungsi dinamis untuk jumlah kriteria berapa pun
export function hitungSAWDinamis(kriteria: Kriteria[], alternatif: Alternatif[]): NilaiNormalisasi[] {
  // Saring kriteria yang dapat dipetakan
  const stats: { kriteria: Kriteria; field: keyof Alternatif; minVal: number; maxVal: number }[] = []
  for (const k of kriteria) {
    const field = mapKriteriaToField(k.nama)
    if (!field) {
      console.warn(`Kriteria "${k.nama}" tidak dikenali, akan diabaikan dalam perhitungan.`)
      continue
    }
    const values = alternatif.map(alt => alt[field] as number)
    const minVal = Math.min(...values)
    const maxVal = Math.max(...values)
    stats.push({ kriteria: k, field, minVal, maxVal })
  }

  if (stats.length === 0) {
    console.error('Tidak ada kriteria yang valid untuk perhitungan SAW.')
    return []
  }

  const hasil: NilaiNormalisasi[] = alternatif.map(alt => {
    const normalisasi: Record<string, number> = {}
    let skor = 0

    for (const stat of stats) {
      const { kriteria, field, minVal, maxVal } = stat
      const nilai = alt[field] as number
      let norm = 0
      if (kriteria.jenis === 'benefit') {
        norm = maxVal === 0 ? 0 : nilai / maxVal
      } else { // cost
        norm = nilai === 0 ? 0 : minVal / nilai
      }
      const key = `c${kriteria.id}_norm`
      normalisasi[key] = norm
      skor += kriteria.bobot * norm
    }

    return {
      alternatifId: alt.id,
      nama: alt.nama,
      skor,
      ...normalisasi
    } as NilaiNormalisasi
  })

  return hasil.sort((a, b) => b.skor - a.skor)
}