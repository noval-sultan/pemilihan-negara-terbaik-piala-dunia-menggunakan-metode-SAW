import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { kriteriaData as defaultKriteria, alternatifData as defaultAlternatif } from '@/lib/data'

export async function GET() {
  try {
    // Ambil kriteria
    let { data: kriteria, error: errK } = await supabaseAdmin
      .from('kriteria')
      .select('*')
      .order('id')
    if (errK) throw errK

    // Ambil alternatif
    let { data: alternatif, error: errA } = await supabaseAdmin
      .from('alternatif')
      .select('*')
      .order('id')
    if (errA) throw errA

    // Jika data kosong, seed default
    if (!kriteria || kriteria.length === 0) {
      console.log('Seeding default kriteria...')
      const { error: seedK } = await supabaseAdmin.from('kriteria').insert(defaultKriteria)
      if (seedK) throw seedK
      
      console.log('Seeding default alternatif...')
      const { error: seedA } = await supabaseAdmin.from('alternatif').insert(defaultAlternatif)
      if (seedA) throw seedA

      // Ambil ulang setelah seed
      const { data: newKriteria } = await supabaseAdmin.from('kriteria').select('*').order('id')
      const { data: newAlternatif } = await supabaseAdmin.from('alternatif').select('*').order('id')
      kriteria = newKriteria
      alternatif = newAlternatif
    }

    // Pastikan data tidak null
    return NextResponse.json({ 
      kriteria: kriteria || [], 
      alternatif: alternatif || [] 
    })
  } catch (error: any) {
    console.error('Error in GET /api/data:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { kriteria, alternatif } = body

    if (!kriteria || !alternatif || !Array.isArray(kriteria) || !Array.isArray(alternatif)) {
      return NextResponse.json({ error: 'Invalid data format' }, { status: 400 })
    }

    // Hapus semua data lama
    await supabaseAdmin.from('kriteria').delete().neq('id', 0)
    await supabaseAdmin.from('alternatif').delete().neq('id', 0)

    // Insert data baru
    const { error: errK } = await supabaseAdmin.from('kriteria').insert(kriteria)
    if (errK) throw errK
    const { error: errA } = await supabaseAdmin.from('alternatif').insert(alternatif)
    if (errA) throw errA

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Error in POST /api/data:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}