'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/lib/auth-context'
import { Loader2, Shield, Eye, Users, CheckSquare } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

const DEMO_ACCOUNTS = [
  {
    role: 'admin',
    email: 'admin@ecms.test',
    password: 'AdminTest@123',
    title: 'Admin',
    description: 'Full system access, manage users and view all data',
    icon: Shield,
    color: 'bg-red-500/20 border-red-500/50 hover:bg-red-500/30',
  },
  {
    role: 'inspector',
    email: 'inspector@ecms.test',
    password: 'InspectorTest@123',
    title: 'Inspector',
    description: 'Conduct inspections and report non-conformities',
    icon: CheckSquare,
    color: 'bg-blue-500/20 border-blue-500/50 hover:bg-blue-500/30',
  },
  {
    role: 'client',
    email: 'client@ecms.test',
    password: 'ClientTest@123',
    title: 'Client',
    description: 'View assets and schedule inspections',
    icon: Users,
    color: 'bg-green-500/20 border-green-500/50 hover:bg-green-500/30',
  },
  {
    role: 'auditor',
    email: 'auditor@ecms.test',
    password: 'AuditorTest@123',
    title: 'Auditor',
    description: 'View audit trails and generate reports',
    icon: Eye,
    color: 'bg-purple-500/20 border-purple-500/50 hover:bg-purple-500/30',
  },
]

export default function DemoLoginPage() {
  const [loading, setLoading] = useState<string | null>(null)
  const [error, setError] = useState('')
  const router = useRouter()
  const { loginAsRole } = useAuth()

  const handleDemoLogin = async (role: 'admin' | 'inspector' | 'client' | 'auditor', title: string) => {
    setLoading(role)
    setError('')

    try {
      loginAsRole(role)
      setTimeout(() => {
        router.push('/dashboard')
      }, 300)
    } catch (err: any) {
      setError(`Failed to login as ${title}: ${err.message}`)
      setLoading(null)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">ECMS</h1>
            <p className="text-sm text-muted-foreground">Demo Login</p>
          </div>
          <a href="/" className="text-muted-foreground hover:text-foreground text-sm">
            Back to Home
          </a>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Quick Demo Access</h2>
            <p className="text-muted-foreground text-lg">
              Choose a role to explore the ECMS platform instantly
            </p>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-8">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DEMO_ACCOUNTS.map((account) => {
              const Icon = account.icon
              return (
                <Card key={account.role} className={`border-2 cursor-pointer transition-all ${account.color}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="flex items-center gap-2 mb-2">
                          <Icon className="w-5 h-5" />
                          {account.title}
                        </CardTitle>
                        <CardDescription>{account.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="bg-secondary/50 p-3 rounded text-sm font-mono">
                        <div className="text-muted-foreground">
                          <div>Email: {account.email}</div>
                          <div>Password: {account.password}</div>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleDemoLogin(account.role as 'admin' | 'inspector' | 'client' | 'auditor', account.title)}
                        disabled={loading !== null}
                        className="w-full"
                      >
                        {loading === account.role ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Logging in...
                          </>
                        ) : (
                          `Login as ${account.title}`
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="mt-12 p-6 bg-secondary rounded-lg">
            <h3 className="font-semibold mb-4">Don't see your account?</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>These demo accounts should already exist in your system. If you're getting login errors:</p>
              <ol className="list-decimal list-inside space-y-1 ml-2">
                <li>Go to the <a href="/setup" className="text-primary hover:underline">Setup Page</a> to create them</li>
                <li>Or visit <a href="/signup" className="text-primary hover:underline">Sign Up</a> to create a custom account</li>
                <li>Check <a href="/api/debug/check-users" target="_blank" className="text-primary hover:underline">registered users</a> to verify they exist</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
