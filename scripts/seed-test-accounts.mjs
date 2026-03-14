import { createClient } from '@supabase/supabase-js'

// Get environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase environment variables')
  process.exit(1)
}

// Create Supabase client with service role key for admin operations
const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

async function createTestAccounts() {
  const testAccounts = [
    {
      email: 'admin@ecms.test',
      password: 'AdminTest@123',
      role: 'admin',
      name: 'Admin User',
    },
    {
      email: 'inspector@ecms.test',
      password: 'Inspector@123',
      role: 'inspector',
      name: 'Inspector User',
    },
    {
      email: 'client@ecms.test',
      password: 'Client@123',
      role: 'client',
      name: 'Client User',
    },
    {
      email: 'auditor@ecms.test',
      password: 'Auditor@123',
      role: 'auditor',
      name: 'Auditor User',
    },
  ]

  console.log('Creating test accounts...\n')

  for (const account of testAccounts) {
    try {
      // Create auth user
      const { data: authData, error: authError } = await supabase.auth.admin.createUser({
        email: account.email,
        password: account.password,
        email_confirm: true,
      })

      if (authError) {
        console.error(`Error creating auth user ${account.email}:`, authError.message)
        continue
      }

      // Create user profile in users table
      const { error: profileError } = await supabase.from('users').insert({
        id: authData.user.id,
        email: account.email,
        name: account.name,
        role: account.role,
        status: 'active',
        created_at: new Date().toISOString(),
      })

      if (profileError) {
        console.error(`Error creating profile for ${account.email}:`, profileError.message)
      } else {
        console.log(`✓ Created ${account.role} account:`)
        console.log(`  Email: ${account.email}`)
        console.log(`  Password: ${account.password}`)
        console.log()
      }
    } catch (error) {
      console.error(`Unexpected error for ${account.email}:`, error)
    }
  }

  console.log('Test account creation complete!')
  console.log('\nTest Credentials:')
  console.log('================')
  testAccounts.forEach((account) => {
    console.log(`\n${account.role.toUpperCase()}:`)
    console.log(`Email: ${account.email}`)
    console.log(`Password: ${account.password}`)
  })
}

createTestAccounts().catch(console.error)
