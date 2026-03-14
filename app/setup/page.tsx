'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Loader2, AlertCircle, CheckCircle } from 'lucide-react'

export default function SetupPage() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [accounts, setAccounts] = useState<any[]>([])

  const handleSeedAccounts = async () => {
    setLoading(true)
    setMessage('')
    setError('')
    setAccounts([])

    try {
      // Get the seed secret from environment or use a default for demo
      const seedSecret = process.env.NEXT_PUBLIC_SEED_SECRET || 'demo-seed-secret'
      
      console.log('[v0] Seeding test accounts...')
      const response = await fetch('/api/seed-test-accounts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${seedSecret}`,
        },
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to seed accounts')
      }

      const data = await response.json()
      console.log('[v0] Seed response:', data)
      
      setAccounts(data.accounts || [])
      setMessage('Test accounts created successfully! You can now login with the test credentials.')
    } catch (err: any) {
      console.error('[v0] Seed error:', err)
      setError(err.message || 'Failed to seed test accounts')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2">ECMS Setup</h1>
          <p className="text-muted-foreground">Initialize test accounts for the Electrical Compliance Management System</p>
        </div>

        <Card className="border-border mb-6">
          <CardHeader>
            <CardTitle>Create Test Accounts</CardTitle>
            <CardDescription>Click the button below to create demo accounts for testing</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {message && (
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            )}

            <Button
              onClick={handleSeedAccounts}
              disabled={loading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Accounts...
                </>
              ) : (
                'Create Test Accounts'
              )}
            </Button>

            {accounts.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-border">
                <h3 className="font-semibold text-foreground">Created Accounts:</h3>
                <div className="space-y-2">
                  {accounts.map((account, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg border ${
                        account.status === 'success'
                          ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800'
                          : 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-mono text-sm font-semibold text-foreground">{account.email}</p>
                          {account.password && (
                            <p className="font-mono text-xs text-muted-foreground">Pass: {account.password}</p>
                          )}
                          {account.role && (
                            <p className="text-xs text-muted-foreground">Role: {account.role}</p>
                          )}
                        </div>
                        <div className={`text-xs font-semibold ${
                          account.status === 'success'
                            ? 'text-green-700 dark:text-green-400'
                            : 'text-red-700 dark:text-red-400'
                        }`}>
                          {account.status === 'success' ? '✓' : '✗'}
                        </div>
                      </div>
                      {account.message && account.status !== 'success' && (
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">{account.message}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Link href="/login" className="block mt-6">
              <Button variant="outline" className="w-full border-border text-foreground hover:bg-secondary">
                Go to Login
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-base">Test Credentials</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="font-mono space-y-1 text-xs">
                <div><span className="text-primary font-semibold">Admin:</span> admin@ecms.test / AdminTest@123</div>
                <div><span className="text-primary font-semibold">Inspector:</span> inspector@ecms.test / InspectorTest@123</div>
                <div><span className="text-primary font-semibold">Client:</span> client@ecms.test / ClientTest@123</div>
                <div><span className="text-primary font-semibold">Auditor:</span> auditor@ecms.test / AuditorTest@123</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
