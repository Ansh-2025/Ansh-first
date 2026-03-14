'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'
import { Loader2 } from 'lucide-react'
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

interface ReportData {
  assetsByStatus: Array<{ name: string; value: number }>
  inspectionsByStatus: Array<{ name: string; value: number }>
  nonConformitiesBySeverity: Array<{ name: string; value: number }>
  certificatesStatus: Array<{ name: string; value: number }>
}

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6']

export default function ReportsPage() {
  const { user } = useAuth()
  const [data, setData] = useState<ReportData>({
    assetsByStatus: [],
    inspectionsByStatus: [],
    nonConformitiesBySeverity: [],
    certificatesStatus: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchReportData()
  }, [])

  const fetchReportData = async () => {
    try {
      const [assetsRes, inspectionsRes, nonConformitiesRes, certificatesRes] = await Promise.all([
        supabase.from('electrical_assets').select('status', { count: 'exact' }),
        supabase.from('inspections').select('status', { count: 'exact' }),
        supabase.from('non_conformities').select('severity', { count: 'exact' }),
        supabase.from('certificates').select('status', { count: 'exact' }),
      ])

      const processStatusData = (data: any[], field: string) => {
        const counts: Record<string, number> = {}
        data?.forEach((item) => {
          const key = item[field] || 'unknown'
          counts[key] = (counts[key] || 0) + 1
        })
        return Object.entries(counts).map(([name, value]) => ({
          name: name.charAt(0).toUpperCase() + name.slice(1).replace(/_/g, ' '),
          value,
        }))
      }

      setData({
        assetsByStatus: processStatusData(assetsRes.data || [], 'status'),
        inspectionsByStatus: processStatusData(inspectionsRes.data || [], 'status'),
        nonConformitiesBySeverity: processStatusData(nonConformitiesRes.data || [], 'severity'),
        certificatesStatus: processStatusData(certificatesRes.data || [], 'status'),
      })
    } catch (error) {
      console.error('[v0] Error fetching report data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground">System performance and compliance analytics</p>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Assets by Status */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Assets by Status</CardTitle>
              <CardDescription>Distribution of electrical assets across status categories</CardDescription>
            </CardHeader>
            <CardContent>
              {data.assetsByStatus.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={data.assetsByStatus}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} (${value})`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {data.assetsByStatus.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  No data available
                </div>
              )}
            </CardContent>
          </Card>

          {/* Inspections by Status */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Inspections by Status</CardTitle>
              <CardDescription>Inspection progress and completion rates</CardDescription>
            </CardHeader>
            <CardContent>
              {data.inspectionsByStatus.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.inspectionsByStatus}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  No data available
                </div>
              )}
            </CardContent>
          </Card>

          {/* Non-Conformities by Severity */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Non-Conformities by Severity</CardTitle>
              <CardDescription>Breakdown of non-conformities by severity level</CardDescription>
            </CardHeader>
            <CardContent>
              {data.nonConformitiesBySeverity.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.nonConformitiesBySeverity}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--color-border))" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  No data available
                </div>
              )}
            </CardContent>
          </Card>

          {/* Certificates Status */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Certificates Status</CardTitle>
              <CardDescription>Compliance certificate status overview</CardDescription>
            </CardHeader>
            <CardContent>
              {data.certificatesStatus.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={data.certificatesStatus}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} (${value})`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {data.certificatesStatus.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  No data available
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
