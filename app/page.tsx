'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'

export default function HomePage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    // Auto-redirect to dashboard if user is logged in
    if (!loading && user) {
      router.push('/dashboard')
    }
  }, [user, loading, router])

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Demo Banner */}
      <div className="bg-emerald-900/30 border-b border-emerald-700/50">
        <div className="container mx-auto px-4 py-3">
          <p className="text-sm text-emerald-300">
            🚀 <strong>Demo Mode:</strong> Click "Quick Demo" to instantly access test accounts for Admin, Inspector, Client, or Auditor roles.
          </p>
        </div>
      </div>

      {/* Navigation */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold">ECMS</div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost">Dashboard</Button>
                </Link>
                <Link href="/profile">
                  <Button variant="ghost">{user.firstName}</Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost">Sign In</Button>
                </Link>
                <Link href="/signup">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-5xl font-bold mb-6 text-balance">
          Electrical Compliance Management System
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          Streamline your electrical compliance process with our comprehensive management platform.
          Track assets, manage inspections, and ensure standards compliance.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          {!user && (
            <>
              <Link href="/demo-login">
                <Button className="bg-emerald-600 text-white hover:bg-emerald-700 px-8 h-12">
                  Quick Demo
                </Button>
              </Link>
              <Link href="/login">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-12">
                  Sign In
                </Button>
              </Link>
              <Link href="/setup">
                <Button variant="outline" className="border-border px-8 h-12">
                  Setup Demo
                </Button>
              </Link>
            </>
          )}
        </div>
        <div className="flex gap-4 justify-center">
          {user ? (
            <Link href="/dashboard">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Go to Dashboard
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/signup">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Sign Up
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="border-border text-foreground">
                  Sign In
                </Button>
              </Link>
            </>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Asset Management',
              description: 'Track and manage all electrical assets with detailed information',
            },
            {
              title: 'Inspection Workflow',
              description: 'Streamlined inspection process from scheduling to completion',
            },
            {
              title: 'Compliance Tracking',
              description: 'Monitor compliance status and non-conformities in real-time',
            },
            {
              title: 'Multi-Role Access',
              description: 'Role-based access control for admins, inspectors, clients, and auditors',
            },
            {
              title: 'Reporting',
              description: 'Generate comprehensive compliance and audit reports',
            },
            {
              title: 'Certification',
              description: 'Issue and manage compliance certificates automatically',
            },
          ].map((feature, index) => (
            <div key={index} className="p-6 border border-border rounded-lg bg-card">
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to get started?</h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Join thousands of organizations managing their electrical compliance with ECMS.
        </p>
        <Link href="/signup">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Create Your Account
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-muted-foreground">
          <p>&copy; 2026 ECMS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
