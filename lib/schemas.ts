import { z } from 'zod'

// User Roles
export enum UserRole {
  ADMIN = 'admin',
  INSPECTOR = 'inspector',
  CLIENT = 'client',
  AUDITOR = 'auditor',
}

// Authentication Schemas
export const SignUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  role: z.enum(['admin', 'inspector', 'client', 'auditor']),
})

export const SignInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
})

export const UpdateProfileSchema = z.object({
  firstName: z.string().min(1, 'First name is required').optional(),
  lastName: z.string().min(1, 'Last name is required').optional(),
  phone: z.string().optional(),
  avatar_url: z.string().url().optional(),
})

// User Profile
export const UserProfileSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  role: z.enum(['admin', 'inspector', 'client', 'auditor']),
  phone: z.string().nullable(),
  avatar_url: z.string().url().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
})

export type UserProfile = z.infer<typeof UserProfileSchema>
export type SignUpInput = z.infer<typeof SignUpSchema>
export type SignInInput = z.infer<typeof SignInSchema>
export type UpdateProfileInput = z.infer<typeof UpdateProfileSchema>

// Asset Schemas
export const ElectricalAssetSchema = z.object({
  id: z.string(),
  client_id: z.string(),
  asset_name: z.string().min(1),
  asset_type: z.string(),
  location: z.string(),
  installation_date: z.string().date(),
  last_inspected: z.string().date().nullable(),
  next_inspection_due: z.string().date(),
  status: z.enum(['operational', 'non-compliant', 'maintenance-required']),
  created_at: z.string(),
  updated_at: z.string(),
})

export type ElectricalAsset = z.infer<typeof ElectricalAssetSchema>

// Inspection Schemas
export const InspectionSchema = z.object({
  id: z.string(),
  asset_id: z.string(),
  inspector_id: z.string(),
  client_id: z.string(),
  inspection_date: z.string().date(),
  scheduled_date: z.string().date(),
  status: z.enum(['scheduled', 'in-progress', 'completed', 'cancelled']),
  findings: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
})

export const InspectionChecklistSchema = z.object({
  id: z.string(),
  inspection_id: z.string(),
  requirement_id: z.string(),
  compliant: z.boolean(),
  notes: z.string().nullable(),
  created_at: z.string(),
})

export type Inspection = z.infer<typeof InspectionSchema>
export type InspectionChecklist = z.infer<typeof InspectionChecklistSchema>

// Non-Compliance Schemas
export const NonComplianceSchema = z.object({
  id: z.string(),
  inspection_id: z.string(),
  asset_id: z.string(),
  requirement_id: z.string(),
  description: z.string(),
  severity: z.enum(['critical', 'major', 'minor']),
  status: z.enum(['open', 'in-progress', 'resolved', 'accepted']),
  deadline: z.string().date(),
  created_at: z.string(),
  updated_at: z.string(),
})

export type NonCompliance = z.infer<typeof NonComplianceSchema>

// Compliance Standard Schemas
export const ComplianceStandardSchema = z.object({
  id: z.string(),
  standard_name: z.string(),
  description: z.string(),
  version: z.string(),
  jurisdiction: z.string(),
  created_at: z.string(),
})

export type ComplianceStandard = z.infer<typeof ComplianceStandardSchema>
