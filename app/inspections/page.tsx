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
import { Loader2, Plus, Eye, CheckCircle2, Clock } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface Inspection {
  id: string
  asset_id: string
  inspector_id: string
  client_id: string
  scheduled_date: string
  inspection_date: string | null
  status: string
  findings: string | null
}

interface Asset {
  id: string
  asset_name: string
}

export default function InspectionsPage() {
  const { user } = useAuth()
  const [inspections, setInspections] = useState<Inspection[]>([])
  const [assets, setAssets] = useState<Asset[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    asset_id: '',
    inspector_id: '',
    scheduled_date: '',
  })
  const [inspectors, setInspectors] = useState<any[]>([])

  useEffect(() => {
    fetchInspections()
    fetchAssets()
    fetchInspectors()
  }, [])

  const fetchInspections = async () => {
    try {
      const response = await fetch('/api/inspections')
      if (response.ok) {
        const data = await response.json()
        setInspections(data.inspections || [])
      }
    } catch (error) {
      console.error('[v0] Error fetching inspections:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchAssets = async () => {
    try {
      const response = await fetch('/api/assets')
      if (response.ok) {
        const data = await response.json()
        setAssets(data.assets || [])
      }
    } catch (error) {
      console.error('[v0] Error fetching assets:', error)
    }
  }

  const fetchInspectors = async () => {
    try {
      const response = await fetch('/api/users?role=inspector')
      if (response.ok) {
        const data = await response.json()
        setInspectors(data.users || [])
      }
    } catch (error) {
      console.error('[v0] Error fetching inspectors:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/inspections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setDialogOpen(false)
        setFormData({
          asset_id: '',
          inspector_id: '',
          scheduled_date: '',
        })
        await fetchInspections()
      }
    } catch (error) {
      console.error('[v0] Error creating inspection:', error)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-green-500" />
      case 'scheduled':
        return <Clock className="w-4 h-4 text-blue-500" />
      case 'in-progress':
        return <Loader2 className="w-4 h-4 text-yellow-500 animate-spin" />
      default:
        return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/10 text-green-700'
      case 'scheduled':
        return 'bg-blue-500/10 text-blue-700'
      case 'in-progress':
        return 'bg-yellow-500/10 text-yellow-700'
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
            <h1 className="text-2xl font-bold text-foreground">Inspections</h1>
            <p className="text-muted-foreground">Manage and track electrical inspections</p>
          </div>
          {(user?.role === 'admin' || user?.role === 'client') && (
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Schedule Inspection
                </Button>
              </DialogTrigger>
              <DialogContent className="border-border bg-background">
                <DialogHeader>
                  <DialogTitle>Schedule Inspection</DialogTitle>
                  <DialogDescription>Create a new inspection for an electrical asset</DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Asset</label>
                    <Select value={formData.asset_id} onValueChange={(value) =>
                      setFormData({ ...formData, asset_id: value })
                    }>
                      <SelectTrigger className="bg-input text-foreground border-border">
                        <SelectValue placeholder="Select asset" />
                      </SelectTrigger>
                      <SelectContent className="bg-background border-border">
                        {assets.map((asset) => (
                          <SelectItem key={asset.id} value={asset.id}>
                            {asset.asset_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Inspector</label>
                    <Select value={formData.inspector_id} onValueChange={(value) =>
                      setFormData({ ...formData, inspector_id: value })
                    }>
                      <SelectTrigger className="bg-input text-foreground border-border">
                        <SelectValue placeholder="Select inspector" />
                      </SelectTrigger>
                      <SelectContent className="bg-background border-border">
                        {inspectors.map((inspector) => (
                          <SelectItem key={inspector.id} value={inspector.id}>
                            {inspector.first_name} {inspector.last_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Scheduled Date</label>
                    <Input
                      type="date"
                      value={formData.scheduled_date}
                      onChange={(e) =>
                        setFormData({ ...formData, scheduled_date: e.target.value })
                      }
                      required
                      className="bg-input text-foreground border-border"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Schedule Inspection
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
        ) : inspections.length === 0 ? (
          <Card className="border-border">
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">No inspections scheduled</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {inspections.map((inspection) => (
              <Card key={inspection.id} className="border-border">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(inspection.status)}
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(inspection.status)}`}>
                            {inspection.status}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Asset ID</p>
                          <p className="text-foreground font-medium">{inspection.asset_id.slice(0, 8)}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Scheduled</p>
                          <p className="text-foreground font-medium">
                            {new Date(inspection.scheduled_date).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Inspection Date</p>
                          <p className="text-foreground font-medium">
                            {inspection.inspection_date
                              ? new Date(inspection.inspection_date).toLocaleDateString()
                              : 'Not yet'}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Inspector ID</p>
                          <p className="text-foreground font-medium">{inspection.inspector_id.slice(0, 8)}</p>
                        </div>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="ml-4 text-muted-foreground hover:text-foreground"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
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
