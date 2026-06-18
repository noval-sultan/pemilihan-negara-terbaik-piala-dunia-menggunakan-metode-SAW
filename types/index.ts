export interface Kriteria {
  id: number
  nama: string
  bobot: number
  jenis: 'benefit' | 'cost'
}

export interface Alternatif {
  id: number
  nama: string
  rank: number   // C1
  gol: number    // C2
  kebobolan: number // C3
  prestasi: number  // C4
}

// NilaiNormalisasi memiliki properti dinamis c{id}_norm
export interface NilaiNormalisasi {
  alternatifId: number
  nama: string
  skor: number
  [key: string]: number | string // indeks signature untuk nilai normalisasi
}