'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { UserProfile } from '@/lib/schemas'

interface AuthContextType {
  user: UserProfile | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, firstName: string, lastName: string, role: string) => Promise<void>
  signOut: () => Promise<void>
  loginAsRole: (role: 'admin' | 'inspector' | 'client' | 'auditor') => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user data for each role
const MOCK_USERS: Record<string, UserProfile> = {
  admin: {
    id: 'mock-admin-id',
    email: 'admin@ecms.test',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
    phone: '+1-555-0101',
    avatar_url: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  inspector: {
    id: 'mock-inspector-id',
    email: 'inspector@ecms.test',
    firstName: 'Inspector',
    lastName: 'User',
    role: 'inspector',
    phone: '+1-555-0102',
    avatar_url: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  client: {
    id: 'mock-client-id',
    email: 'client@ecms.test',
    firstName: 'Client',
    lastName: 'User',
    role: 'client',
    phone: '+1-555-0103',
    avatar_url: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  auditor: {
    id: 'mock-auditor-id',
    email: 'auditor@ecms.test',
    firstName: 'Auditor',
    lastName: 'User',
    role: 'auditor',
    phone: '+1-555-0104',
    avatar_url: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if there's a stored mock user in localStorage
    const storedUser = localStorage.getItem('mock_user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('[v0] Error parsing stored user:', error)
        // Auto-login with admin account on error
        const adminUser = MOCK_USERS.admin
        setUser(adminUser)
        localStorage.setItem('mock_user', JSON.stringify(adminUser))
      }
    } else {
      // Auto-login with admin account on first load
      const adminUser = MOCK_USERS.admin
      setUser(adminUser)
      localStorage.setItem('mock_user', JSON.stringify(adminUser))
    }
    setLoading(false)
  }, [])

  const signIn = async (email: string, password: string) => {
    // Mock authentication - just check if it's a demo account
    const role = Object.entries(MOCK_USERS).find(
      ([_, user]) => user.email === email
    )?.[0] as keyof typeof MOCK_USERS | undefined

    if (role && MOCK_USERS[role]) {
      const mockUser = MOCK_USERS[role]
      setUser(mockUser)
      localStorage.setItem('mock_user', JSON.stringify(mockUser))
    } else {
      throw new Error('Invalid credentials. Use demo accounts: admin@ecms.test, inspector@ecms.test, client@ecms.test, or auditor@ecms.test')
    }
  }

  const signUp = async (email: string, password: string, firstName: string, lastName: string, role: string) => {
    // Mock signup - create a new user
    const newUser: UserProfile = {
      id: `mock-user-${Date.now()}`,
      email,
      firstName,
      lastName,
      role: role as 'admin' | 'inspector' | 'client' | 'auditor',
      phone: null,
      avatar_url: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    setUser(newUser)
    localStorage.setItem('mock_user', JSON.stringify(newUser))
  }

  const signOut = async () => {
    setUser(null)
    localStorage.removeItem('mock_user')
  }

  const loginAsRole = (role: 'admin' | 'inspector' | 'client' | 'auditor') => {
    const mockUser = MOCK_USERS[role]
    setUser(mockUser)
    localStorage.setItem('mock_user', JSON.stringify(mockUser))
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, loginAsRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
