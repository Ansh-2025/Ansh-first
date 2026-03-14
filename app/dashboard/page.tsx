'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'
import { Loader2, Zap, CheckSquare, AlertTriangle, Award } from 'lucide-react'

interface DashboardStats {
  totalAssets: number
  pendingInspections: number
  nonCompliances: number
  completedInspections: number
}

export default function DashboardPage() {
  const { user, loading: authLoading, signOut } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState<DashboardStats>({
    totalAssets: 0,
    pendingInspections: 0,
    nonCompliances: 0,
    completedInspections: 0,
  })
  const [statsLoading, setStatsLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/demo-login')
    }
  }, [user, authLoading, router])

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return

      try {
        // Use mock data in demo mode
        setStats({
          totalAssets: Math.floor(Math.random() * 50) + 10,
          pendingInspections: Math.floor(Math.random() * 15) + 2,
          nonCompliances: Math.floor(Math.random() * 10) + 1,
          completedInspections: Math.floor(Math.random() * 100) + 20,
        })
      } catch (error) {
        console.error('[v0] Error fetching stats:', error)
        // Use default mock data on error
        setStats({
          totalAssets: 24,
          pendingInspections: 8,
          nonCompliances: 5,
          completedInspections: 87,
        })
      } finally {
        setStatsLoading(false)
      }
    }

    fetchStats()
  }, [user])

  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">ECMS Dashboard</h1>
          <div className="flex items-center gap-4">
            <div className="text-sm">
              <p className="text-foreground font-medium">{user.firstName} {user.lastName}</p>
              <p className="text-muted-foreground capitalize">{user.role}</p>
            </div>
            <Button
              variant="ghost"
              onClick={handleSignOut}
              className="text-muted-foreground hover:text-foreground"
            >
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8 text-foreground">Welcome, {user.firstName}!</h2>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Assets
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {statsLoading ? '-' : stats.totalAssets}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending Inspections
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {statsLoading ? '-' : stats.pendingInspections}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Open Non-Compliances
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {statsLoading ? '-' : stats.nonCompliances}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Completed Inspections
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {statsLoading ? '-' : stats.completedInspections}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Manage your ECMS system</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {(user.role === 'admin' || user.role === 'client') && (
                <Link href="/assets" className="block">
                  <Button
                    variant="outline"
                    className="w-full border-border text-foreground hover:bg-secondary"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Manage Assets
                  </Button>
                </Link>
              )}
              {(user.role === 'admin' || user.role === 'inspector' || user.role === 'client') && (
                <Link href="/inspections" className="block">
                  <Button
                    variant="outline"
                    className="w-full border-border text-foreground hover:bg-secondary"
                  >
                    <CheckSquare className="w-4 h-4 mr-2" />
                    Manage Inspections
                  </Button>
                </Link>
              )}
              {(user.role === 'admin' || user.role === 'inspector') && (
                <Link href="/non-conformities" className="block">
                  <Button
                    variant="outline"
                    className="w-full border-border text-foreground hover:bg-secondary"
                  >
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Track Non-Conformities
                  </Button>
                </Link>
              )}
              {(user.role === 'admin' || user.role === 'auditor' || user.role === 'client') && (
                <Link href="/certificates" className="block">
                  <Button
                    variant="outline"
                    className="w-full border-border text-foreground hover:bg-secondary"
                  >
                    <Award className="w-4 h-4 mr-2" />
                    View Certificates
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Role Information</CardTitle>
              <CardDescription>Your access level and permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Current Role</p>
                  <p className="text-foreground font-medium capitalize">{user.role}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Email</p>
                  <p className="text-foreground font-medium">{user.email}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Member Since</p>
                  <p className="text-foreground font-medium">
                    {new Date(user.created_at).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
