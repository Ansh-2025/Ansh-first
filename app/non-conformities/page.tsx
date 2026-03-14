'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Loader2, Plus, AlertTriangle, AlertCircle, AlertOctagon } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

interface NonConformity {
  id: string
  inspection_id: string
  asset_id: string
  requirement_id: string
  description: string
  severity: string
  status: string
  deadline: string
  created_at: string
}

export default function NonConformitiesPage() {
  const { user } = useAuth()
  const [nonConformities, setNonConformities] = useState<NonConformity[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    inspection_id: '',
    asset_id: '',
    requirement_id: '',
    description: '',
    severity: 'major',
    deadline: '',
  })

  useEffect(() => {
    fetchNonConformities()
  }, [])

  const fetchNonConformities = async () => {
    try {
      const response = await fetch('/api/non-conformities')
      if (response.ok) {
        const data = await response.json()
        setNonConformities(data.nonConformities || [])
      }
    } catch (error) {
      console.error('[v0] Error fetching non-conformities:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/non-conformities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setDialogOpen(false)
        setFormData({
          inspection_id: '',
          asset_id: '',
          requirement_id: '',
          description: '',
          severity: 'major',
          deadline: '',
        })
        await fetchNonConformities()
      }
    } catch (error) {
      console.error('[v0] Error creating non-conformity:', error)
    }
  }

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/non-conformities/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        await fetchNonConformities()
      }
    } catch (error) {
      console.error('[v0] Error updating non-conformity:', error)
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertOctagon className="w-4 h-4 text-red-500" />
      case 'major':
        return <AlertTriangle className="w-4 h-4 text-orange-500" />
      case 'minor':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500/10 text-red-700'
      case 'major':
        return 'bg-orange-500/10 text-orange-700'
      case 'minor':
        return 'bg-yellow-500/10 text-yellow-700'
      default:
        return 'bg-gray-500/10 text-gray-700'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-red-500/10 text-red-700'
      case 'in-progress':
        return 'bg-blue-500/10 text-blue-700'
      case 'resolved':
        return 'bg-green-500/10 text-green-700'
      case 'accepted':
        return 'bg-purple-500/10 text-purple-700'
      default:
        return 'bg-gray-500/10 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Non-Conformities</h1>
            <p className="text-muted-foreground">Track and manage compliance issues</p>
          </div>
          {(user?.role === 'admin' || user?.role === 'inspector') && (
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Report Non-Conformity
                </Button>
              </DialogTrigger>
              <DialogContent className="border-border bg-background">
                <DialogHeader>
                  <DialogTitle>Report Non-Conformity</DialogTitle>
                  <DialogDescription>
                    Document a compliance issue found during inspection
                  </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Inspection ID</label>
                    <Input
                      placeholder="Inspection ID"
                      value={formData.inspection_id}
                      onChange={(e) =>
                        setFormData({ ...formData, inspection_id: e.target.value })
                      }
                      required
                      className="bg-input text-foreground border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Asset ID</label>
                    <Input
                      placeholder="Asset ID"
                      value={formData.asset_id}
                      onChange={(e) =>
                        setFormData({ ...formData, asset_id: e.target.value })
                      }
                      required
                      className="bg-input text-foreground border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Requirement ID</label>
                    <Input
                      placeholder="Requirement ID"
                      value={formData.requirement_id}
                      onChange={(e) =>
                        setFormData({ ...formData, requirement_id: e.target.value })
                      }
                      required
                      className="bg-input text-foreground border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Description</label>
                    <Textarea
                      placeholder="Describe the non-conformity"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      required
                      className="bg-input text-foreground border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Severity</label>
                    <Select value={formData.severity} onValueChange={(value) =>
                      setFormData({ ...formData, severity: value })
                    }>
                      <SelectTrigger className="bg-input text-foreground border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-background border-border">
                        <SelectItem value="minor">Minor</SelectItem>
                        <SelectItem value="major">Major</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Deadline</label>
                    <Input
                      type="date"
                      value={formData.deadline}
                      onChange={(e) =>
                        setFormData({ ...formData, deadline: e.target.value })
                      }
                      required
                      className="bg-input text-foreground border-border"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Report Non-Conformity
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : nonConformities.length === 0 ? (
          <Card className="border-border">
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">No non-conformities recorded</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {nonConformities.map((nc) => (
              <Card key={nc.id} className="border-border">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getSeverityIcon(nc.severity)}
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityColor(nc.severity)}`}>
                            {nc.severity}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(nc.status)}`}>
                            {nc.status}
                          </span>
                        </div>
                        <p className="text-foreground font-medium mb-2">{nc.description}</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Inspection ID</p>
                            <p className="text-foreground font-mono text-xs">
                              {nc.inspection_id.slice(0, 8)}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Asset ID</p>
                            <p className="text-foreground font-mono text-xs">
                              {nc.asset_id.slice(0, 8)}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Reported</p>
                            <p className="text-foreground font-medium">
                              {new Date(nc.created_at).toLocaleDateString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Deadline</p>
                            <p className="text-foreground font-medium">
                              {new Date(nc.deadline).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {nc.status !== 'resolved' && (user?.role === 'admin' || user?.role === 'inspector') && (
                      <div className="flex gap-2 pt-2 border-t border-border">
                        <Select value={nc.status} onValueChange={(value) =>
                          handleStatusChange(nc.id, value)
                        }>
                          <SelectTrigger className="w-40 bg-input text-foreground border-border h-8 text-sm">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-background border-border">
                            <SelectItem value="open">Open</SelectItem>
                            <SelectItem value="in-progress">In Progress</SelectItem>
                            <SelectItem value="resolved">Resolved</SelectItem>
                            <SelectItem value="accepted">Accepted</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
