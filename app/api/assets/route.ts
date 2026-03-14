import { createServerClient } from '@/lib/supabase-server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Get current user
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get user profile to check role
    const { data: profile, error: profileError } = await supabase
      .from('user_profiles')
      .select('role, id')
      .eq('id', session.user.id)
      .single()

    if (profileError) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 })
    }

    let query = supabase.from('electrical_assets').select('*')

    // Filter based on role
    if (profile.role === 'client') {
      query = query.eq('client_id', profile.id)
    } else if (profile.role === 'inspector') {
      // Inspectors can see all assets
      query = query.select('*')
    }

    const { data: assets, error } = await query

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ assets })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerClient()

    // Get current user
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: profile } = await supabase
      .from('user_profiles')
      .select('id, role')
      .eq('id', session.user.id)
      .single()

    // Only admins and clients can create assets
    if (profile?.role !== 'admin' && profile?.role !== 'client') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await request.json()
    const { asset_name, asset_type, location, installation_date, next_inspection_due } = body

    // Create asset
    const { data: asset, error } = await supabase
      .from('electrical_assets')
      .insert({
        client_id: profile?.role === 'client' ? profile.id : body.client_id,
        asset_name,
        asset_type,
        location,
        installation_date,
        next_inspection_due,
        status: 'operational',
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ asset }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
