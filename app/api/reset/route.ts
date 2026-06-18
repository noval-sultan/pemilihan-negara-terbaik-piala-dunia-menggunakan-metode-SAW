import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { kriteriaData, alternatifData } from '@/lib/data'

export async function POST() {
  try {
    // Hapus semua
    await supabaseAdmin.from('kriteria').delete().neq('id', 0)
    await supabaseAdmin.from('alternatif').delete().neq('id', 0)

    // Insert default
    await supabaseAdmin.from('kriteria').insert(kriteriaData)
    await supabaseAdmin.from('alternatif').insert(alternatifData)

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Error in POST /api/reset:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}