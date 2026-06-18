import { Kriteria, Alternatif } from '@/types'

export const kriteriaData: Kriteria[] = [
  { id: 1, nama: 'Rank (Peringkat FIFA)', bobot: 0.3, jenis: 'cost' },
  { id: 2, nama: 'Gol (Total Gol di Piala Dunia)', bobot: 0.2, jenis: 'benefit' },
  { id: 3, nama: 'Kebobolan (Total Gol Kemasukan)', bobot: 0.2, jenis: 'cost' },
  { id: 4, nama: 'Prestasi (Jumlah Gelar Juara Dunia)', bobot: 0.3, jenis: 'benefit' },
]

export const alternatifData: Alternatif[] = [
  { id: 1, nama: 'Brasil', rank: 1, gol: 229, kebobolan: 105, prestasi: 5 },
  { id: 2, nama: 'Jerman', rank: 11, gol: 226, kebobolan: 125, prestasi: 4 },
  { id: 3, nama: 'Argentina', rank: 2, gol: 144, kebobolan: 93, prestasi: 3 },
  { id: 4, nama: 'Perancis', rank: 3, gol: 136, kebobolan: 85, prestasi: 2 },
  { id: 5, nama: 'Italia', rank: 8, gol: 128, kebobolan: 77, prestasi: 4 },
  { id: 6, nama: 'Spanyol', rank: 10, gol: 108, kebobolan: 74, prestasi: 1 },
  { id: 7, nama: 'Inggris', rank: 4, gol: 104, kebobolan: 68, prestasi: 1 },
  { id: 8, nama: 'Belanda', rank: 6, gol: 96, kebobolan: 66, prestasi: 0 },
  { id: 9, nama: 'Portugal', rank: 9, gol: 61, kebobolan: 41, prestasi: 0 },
  { id: 10, nama: 'Uruguay', rank: 15, gol: 89, kebobolan: 57, prestasi: 2 },
  { id: 11, nama: 'Belgia', rank: 5, gol: 69, kebobolan: 41, prestasi: 0 },
  { id: 12, nama: 'Kroasia', rank: 7, gol: 36, kebobolan: 29, prestasi: 0 },
  { id: 13, nama: 'Meksiko', rank: 12, gol: 66, kebobolan: 63, prestasi: 0 },
  { id: 14, nama: 'Amerika Serikat', rank: 13, gol: 43, kebobolan: 52, prestasi: 0 },
  { id: 15, nama: 'Denmark', rank: 14, gol: 39, kebobolan: 41, prestasi: 0 },
]