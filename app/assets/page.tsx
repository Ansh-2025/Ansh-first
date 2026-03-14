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
import { Loader2, Plus, Trash2, Edit2 } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface Asset {
  id: string
  asset_name: string
  asset_type: string
  location: string
  installation_date: string
  last_inspected: string | null
  next_inspection_due: string
  status: string
}

export default function AssetsPage() {
  const { user } = useAuth()
  const [assets, setAssets] = useState<Asset[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    asset_name: '',
    asset_type: 'switchboard',
    location: '',
    installation_date: '',
    next_inspection_due: '',
  })

  useEffect(() => {
    fetchAssets()
  }, [])

  const fetchAssets = async () => {
    try {
      const response = await fetch('/api/assets')
      if (response.ok) {
        const data = await response.json()
        setAssets(data.assets || [])
      }
    } catch (error) {
      console.error('[v0] Error fetching assets:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const method = editingId ? 'PUT' : 'POST'
      const url = editingId ? `/api/assets/${editingId}` : '/api/assets'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setDialogOpen(false)
        setFormData({
          asset_name: '',
          asset_type: 'switchboard',
          location: '',
          installation_date: '',
          next_inspection_due: '',
        })
        setEditingId(null)
        await fetchAssets()
      }
    } catch (error) {
      console.error('[v0] Error saving asset:', error)
    }
  }

  const handleEdit = (asset: Asset) => {
    setFormData({
      asset_name: asset.asset_name,
      asset_type: asset.asset_type,
      location: asset.location,
      installation_date: asset.installation_date,
      next_inspection_due: asset.next_inspection_due,
    })
    setEditingId(asset.id)
    setDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this asset?')) return

    try {
      const response = await fetch(`/api/assets/${id}`, { method: 'DELETE' })
      if (response.ok) {
        await fetchAssets()
      }
    } catch (error) {
      console.error('[v0] Error deleting asset:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return 'bg-green-500/10 text-green-700'
      case 'non-compliant':
        return 'bg-red-500/10 text-red-700'
      case 'maintenance-required':
        return 'bg-yellow-500/10 text-yellow-700'
      default:
        return 'bg-gray-500/10 text-gray-700'
    }
  }

  if (!user || !['admin', 'client'].includes(user.role)) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="border-border max-w-md">
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">You do not have permission to access this page.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Assets Management</h1>
            <p className="text-muted-foreground">Manage your electrical assets</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={() => {
                  setEditingId(null)
                  setFormData({
                    asset_name: '',
                    asset_type: 'switchboard',
                    location: '',
                    installation_date: '',
                    next_inspection_due: '',
                  })
                }}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Asset
              </Button>
            </DialogTrigger>
            <DialogContent className="border-border bg-background">
              <DialogHeader>
                <DialogTitle>{editingId ? 'Edit Asset' : 'Add New Asset'}</DialogTitle>
                <DialogDescription>
                  {editingId ? 'Update asset information' : 'Create a new electrical asset'}
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Asset Name</label>
                  <Input
                    placeholder="e.g., Main Switchboard"
                    value={formData.asset_name}
                    onChange={(e) =>
                      setFormData({ ...formData, asset_name: e.target.value })
                    }
                    required
                    className="bg-input text-foreground border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Asset Type</label>
                  <Select value={formData.asset_type} onValueChange={(value) =>
                    setFormData({ ...formData, asset_type: value })
                  }>
                    <SelectTrigger className="bg-input text-foreground border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-background border-border">
                      <SelectItem value="switchboard">Switchboard</SelectItem>
                      <SelectItem value="distribution_board">Distribution Board</SelectItem>
                      <SelectItem value="transformer">Transformer</SelectItem>
                      <SelectItem value="generator">Generator</SelectItem>
                      <SelectItem value="cable_run">Cable Run</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Location</label>
                  <Input
                    placeholder="Building / Floor / Area"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    required
                    className="bg-input text-foreground border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Installation Date</label>
                  <Input
                    type="date"
                    value={formData.installation_date}
                    onChange={(e) =>
                      setFormData({ ...formData, installation_date: e.target.value })
                    }
                    required
                    className="bg-input text-foreground border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Next Inspection Due
                  </label>
                  <Input
                    type="date"
                    value={formData.next_inspection_due}
                    onChange={(e) =>
                      setFormData({ ...formData, next_inspection_due: e.target.value })
                    }
                    required
                    className="bg-input text-foreground border-border"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {editingId ? 'Update Asset' : 'Create Asset'}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : assets.length === 0 ? (
          <Card className="border-border">
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">No assets found</p>
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Asset
                  </Button>
                </DialogTrigger>
              </Dialog>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {assets.map((asset) => (
              <Card key={asset.id} className="border-border">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">
                          {asset.asset_name}
                        </h3>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(asset.status)}`}>
                          {asset.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Type</p>
                          <p className="text-foreground font-medium capitalize">
                            {asset.asset_type.replace('_', ' ')}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Location</p>
                          <p className="text-foreground font-medium">{asset.location}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Installed</p>
                          <p className="text-foreground font-medium">
                            {new Date(asset.installation_date).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Next Inspection</p>
                          <p className="text-foreground font-medium">
                            {new Date(asset.next_inspection_due).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEdit(asset)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(asset.id)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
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
