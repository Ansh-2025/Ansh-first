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
import { Loader2, Plus, Download, AlertTriangle } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface Certificate {
  id: string
  asset_id: string
  client_id: string
  inspection_id: string
  certificate_number: string
  issue_date: string
  expiry_date: string
  status: string
  created_at: string
}

export default function CertificatesPage() {
  const { user } = useAuth()
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    asset_id: '',
    client_id: '',
    inspection_id: '',
    certificate_number: '',
    issue_date: '',
    expiry_date: '',
    status: 'active',
  })

  useEffect(() => {
    fetchCertificates()
  }, [])

  const fetchCertificates = async () => {
    try {
      const response = await fetch('/api/certificates')
      if (response.ok) {
        const data = await response.json()
        setCertificates(data.certificates || [])
      }
    } catch (error) {
      console.error('[v0] Error fetching certificates:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/certificates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setDialogOpen(false)
        setFormData({
          asset_id: '',
          client_id: '',
          inspection_id: '',
          certificate_number: '',
          issue_date: '',
          expiry_date: '',
          status: 'active',
        })
        await fetchCertificates()
      }
    } catch (error) {
      console.error('[v0] Error creating certificate:', error)
    }
  }

  const isExpiringSoon = (expiryDate: string) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    const daysUntilExpiry = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return daysUntilExpiry <= 30 && daysUntilExpiry >= 0
  }

  const isExpired = (expiryDate: string) => {
    const today = new Date()
    const expiry = new Date(expiryDate)
    return expiry < today
  }

  const getStatusColor = (status: string, expiryDate: string) => {
    if (isExpired(expiryDate)) {
      return 'bg-red-500/10 text-red-700'
    } else if (isExpiringSoon(expiryDate)) {
      return 'bg-yellow-500/10 text-yellow-700'
    } else if (status === 'active') {
      return 'bg-green-500/10 text-green-700'
    } else {
      return 'bg-gray-500/10 text-gray-700'
    }
  }

  const getStatusText = (status: string, expiryDate: string) => {
    if (isExpired(expiryDate)) {
      return 'Expired'
    } else if (isExpiringSoon(expiryDate)) {
      return 'Expiring Soon'
    }
    return status
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Certificates</h1>
            <p className="text-muted-foreground">Manage compliance certificates</p>
          </div>
          {(user?.role === 'admin' || user?.role === 'auditor') && (
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-2" />
                  Issue Certificate
                </Button>
              </DialogTrigger>
              <DialogContent className="border-border bg-background">
                <DialogHeader>
                  <DialogTitle>Issue Certificate</DialogTitle>
                  <DialogDescription>Create a new compliance certificate</DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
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
                    <label className="text-sm font-medium text-foreground">Client ID</label>
                    <Input
                      placeholder="Client ID"
                      value={formData.client_id}
                      onChange={(e) =>
                        setFormData({ ...formData, client_id: e.target.value })
                      }
                      required
                      className="bg-input text-foreground border-border"
                    />
                  </div>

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
                    <label className="text-sm font-medium text-foreground">Certificate Number</label>
                    <Input
                      placeholder="e.g., CERT-2026-001"
                      value={formData.certificate_number}
                      onChange={(e) =>
                        setFormData({ ...formData, certificate_number: e.target.value })
                      }
                      required
                      className="bg-input text-foreground border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Issue Date</label>
                    <Input
                      type="date"
                      value={formData.issue_date}
                      onChange={(e) =>
                        setFormData({ ...formData, issue_date: e.target.value })
                      }
                      required
                      className="bg-input text-foreground border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Expiry Date</label>
                    <Input
                      type="date"
                      value={formData.expiry_date}
                      onChange={(e) =>
                        setFormData({ ...formData, expiry_date: e.target.value })
                      }
                      required
                      className="bg-input text-foreground border-border"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Issue Certificate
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
        ) : certificates.length === 0 ? (
          <Card className="border-border">
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">No certificates issued</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {certificates.map((cert) => (
              <Card key={cert.id} className="border-border">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-lg font-semibold text-foreground font-mono">
                          {cert.certificate_number}
                        </h3>
                        {isExpired(cert.expiry_date) && (
                          <AlertTriangle className="w-4 h-4 text-red-500" />
                        )}
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(
                            cert.status,
                            cert.expiry_date
                          )}`}
                        >
                          {getStatusText(cert.status, cert.expiry_date)}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Asset</p>
                          <p className="text-foreground font-mono text-xs">
                            {cert.asset_id.slice(0, 8)}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Issued</p>
                          <p className="text-foreground font-medium">
                            {new Date(cert.issue_date).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Expires</p>
                          <p className="text-foreground font-medium">
                            {new Date(cert.expiry_date).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Days Until Expiry</p>
                          <p className="text-foreground font-medium">
                            {Math.ceil(
                              (new Date(cert.expiry_date).getTime() - new Date().getTime()) /
                                (1000 * 60 * 60 * 24)
                            )}{' '}
                            days
                          </p>
                        </div>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="ml-4 text-muted-foreground hover:text-foreground"
                    >
                      <Download className="w-4 h-4" />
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
