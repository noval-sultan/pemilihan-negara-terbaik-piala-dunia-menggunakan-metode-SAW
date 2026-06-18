'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Card from '@/components/Card'
import { useData } from '@/hooks/useData'
import { Kriteria, Alternatif } from '@/types'

export default function UploadPage() {
  const router = useRouter()
  const { updateData, resetData } = useData()
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<{ kriteria: Kriteria[]; alternatif: Alternatif[] } | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isUploading, setIsUploading] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (!selected) return
    setFile(selected)
    setError('')
    setSuccess('')
    
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const json = JSON.parse(ev.target?.result as string)
        if (!json.kriteria || !json.alternatif) {
          throw new Error('File harus memiliki properti "kriteria" dan "alternatif"')
        }
        if (!Array.isArray(json.kriteria) || !Array.isArray(json.alternatif)) {
          throw new Error('kriteria dan alternatif harus berupa array')
        }
        json.kriteria.forEach((k: any) => {
          if (typeof k.id !== 'number' || typeof k.nama !== 'string' || typeof k.bobot !== 'number' || !['benefit','cost'].includes(k.jenis)) {
            throw new Error('Format kriteria tidak valid')
          }
        })
        json.alternatif.forEach((a: any) => {
          if (typeof a.id !== 'number' || typeof a.nama !== 'string' || 
              typeof a.rank !== 'number' || typeof a.gol !== 'number' || 
              typeof a.kebobolan !== 'number' || typeof a.prestasi !== 'number') {
            throw new Error('Format alternatif tidak valid. Harus memiliki rank, gol, kebobolan, prestasi.')
          }
        })
        setPreview(json)
      } catch (err: any) {
        setError(err.message)
        setPreview(null)
      }
    }
    reader.readAsText(selected)
  }

  const handleUpload = async () => {
    if (!preview) return
    setIsUploading(true)
    try {
      await updateData(preview.kriteria, preview.alternatif)
      setSuccess('Data berhasil diupload ke Supabase!')
      setTimeout(() => router.push('/'), 1500)
    } catch (err: any) {
      setError('Gagal menyimpan data: ' + err.message)
    } finally {
      setIsUploading(false)
    }
  }

  const handleReset = async () => {
    setIsUploading(true)
    try {
      await resetData()
      setSuccess('Data direset ke default')
      setFile(null)
      setPreview(null)
      setTimeout(() => router.push('/'), 1000)
    } catch (err: any) {
      setError('Gagal reset data: ' + err.message)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading">Upload Data JSON</h1>
        <p className="subheading mt-1">
          Unggah file JSON dengan struktur kriteria dan alternatif. Data akan disimpan ke Supabase.
        </p>
      </div>

      <Card title="Import Data">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-secondary mb-2">
              File JSON
            </label>
            <input
              type="file"
              accept=".json"
              onChange={handleFileChange}
              className="block w-full text-sm text-muted file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-accent/20 file:text-accent hover:file:bg-accent/30"
            />
          </div>

          {error && (
            <div className="p-3 rounded-md bg-danger/10 text-danger text-sm">
              {error}
            </div>
          )}

          {preview && (
            <div className="p-4 rounded-md bg-accent/5 border border-accent/20">
              <h3 className="font-semibold text-accent mb-2">Preview Data</h3>
              <p className="text-sm">Kriteria: {preview.kriteria.length} item</p>
              <p className="text-sm">Alternatif: {preview.alternatif.length} negara</p>
              <pre className="text-xs bg-black/40 p-2 rounded mt-2 overflow-auto max-h-40">
                {JSON.stringify(preview, null, 2)}
              </pre>
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={handleUpload}
              disabled={!preview || isUploading}
              className="px-4 py-2 rounded-md bg-accent text-black font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isUploading ? 'Menyimpan...' : 'Simpan Data'}
            </button>
            <button
              onClick={handleReset}
              disabled={isUploading}
              className="px-4 py-2 rounded-md border border-border-default text-muted hover:text-white"
            >
              Reset ke Default
            </button>
          </div>

          {success && (
            <div className="p-3 rounded-md bg-success/10 text-success text-sm">
              {success}
            </div>
          )}

          <div className="text-xs text-muted mt-4 pt-3 border-t border-border-subtle">
            <p className="font-mono">Format JSON yang valid:</p>
            <pre className="bg-black/30 p-2 rounded mt-1 overflow-x-auto">
{`{
  "kriteria": [
    { "id": 1, "nama": "Rank", "bobot": 0.3, "jenis": "cost" },
    { "id": 2, "nama": "Gol", "bobot": 0.2, "jenis": "benefit" }
  ],
  "alternatif": [
    { "id": 1, "nama": "Brasil", "rank": 1, "gol": 229, "kebobolan": 105, "prestasi": 5 }
  ]
}`}
            </pre>
            <p className="mt-2">* Setiap alternatif wajib memiliki field: rank, gol, kebobolan, prestasi.</p>
          </div>
        </div>
      </Card>
    </div>
  )
}