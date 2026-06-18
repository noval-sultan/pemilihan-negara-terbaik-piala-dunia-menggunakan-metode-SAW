import { useEffect, useState } from 'react'
import { Kriteria, Alternatif } from '@/types'

export function useData() {
  const [kriteria, setKriteria] = useState<Kriteria[]>([])
  const [alternatif, setAlternatif] = useState<Alternatif[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadData = async () => {
    try {
      const res = await fetch('/api/data')
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Gagal mengambil data')
      }
      const json = await res.json()
      setKriteria(json.kriteria || [])
      setAlternatif(json.alternatif || [])
    } catch (err: any) {
      console.error('Load data error:', err)
      setError(err.message)
    } finally {
      setIsLoaded(true)
    }
  }

  const updateData = async (newKriteria: Kriteria[], newAlternatif: Alternatif[]) => {
    const res = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kriteria: newKriteria, alternatif: newAlternatif }),
    })
    if (!res.ok) {
      const err = await res.json()
      throw new Error(err.error || 'Update failed')
    }
    await loadData()
  }

  const resetData = async () => {
    const res = await fetch('/api/reset', { method: 'POST' })
    if (!res.ok) {
      const err = await res.json()
      throw new Error(err.error || 'Reset failed')
    }
    await loadData()
  }

  useEffect(() => {
    loadData()
  }, [])

  return { kriteria, alternatif, updateData, resetData, isLoaded, error }
}