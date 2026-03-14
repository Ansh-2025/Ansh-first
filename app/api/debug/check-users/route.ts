import { createServerClient } from '@/lib/supabase-server'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = await createServerClient()

    // Check user profiles in database
    const { data: profiles, error: profileError } = await supabase
      .from('user_profiles')
      .select('id, email, first_name, last_name, role')
      .limit(10)

    if (profileError) {
      return NextResponse.json({
        error: 'Failed to fetch profiles',
        details: profileError,
      }, { status: 400 })
    }

    return NextResponse.json({
      message: 'User profiles in database',
      count: profiles?.length || 0,
      profiles,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
