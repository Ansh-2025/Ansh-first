import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error('Missing Supabase credentials')
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

const testAccounts = [
  {
    email: 'admin@ecms.test',
    password: 'AdminTest@123',
    displayName: 'Admin User',
    role: 'admin',
  },
  {
    email: 'inspector@ecms.test',
    password: 'InspectorTest@123',
    displayName: 'Inspector User',
    role: 'inspector',
  },
  {
    email: 'client@ecms.test',
    password: 'ClientTest@123',
    displayName: 'Client User',
    role: 'client',
  },
  {
    email: 'auditor@ecms.test',
    password: 'AuditorTest@123',
    displayName: 'Auditor User',
    role: 'auditor',
  },
]

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    const expectedToken = process.env.SEED_ACCOUNTS_SECRET

    if (!expectedToken || !authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const token = authHeader.substring(7)
    if (token !== expectedToken) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    const results = []

    for (const account of testAccounts) {
      try {
        // Create auth user
        const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
          email: account.email,
          password: account.password,
          email_confirm: true,
        })

        if (authError) {
          results.push({
            email: account.email,
            status: 'error',
            message: authError.message,
          })
          continue
        }

        // Create user profile
        const { error: profileError } = await supabaseAdmin
          .from('user_profiles')
          .insert({
            id: authData.user.id,
            email: account.email,
            first_name: account.displayName.split(' ')[0],
            last_name: account.displayName.split(' ')[1] || '',
            role: account.role,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          })

        if (profileError) {
          results.push({
            email: account.email,
            status: 'partial_error',
            message: `User created but profile failed: ${profileError.message}`,
          })
          continue
        }

        results.push({
          email: account.email,
          password: account.password,
          displayName: account.displayName,
          role: account.role,
          status: 'success',
        })
      } catch (error) {
        results.push({
          email: account.email,
          status: 'error',
          message: error instanceof Error ? error.message : 'Unknown error',
        })
      }
    }

    return NextResponse.json({
      message: 'Test accounts seeding completed',
      accounts: results,
    })
  } catch (error) {
    return NextResponse.json(
      {
        error: 'Failed to seed accounts',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
