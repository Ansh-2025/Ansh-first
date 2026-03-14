-- ECMS Platform Database Schema
-- Electrical Compliance Management System

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ===== USERS & ROLES =====
-- Custom enum for user roles
CREATE TYPE user_role AS ENUM ('admin', 'inspector', 'client', 'auditor');

-- Users table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'client',
  phone TEXT,
  organization_id UUID,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Organizations table
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  registration_number TEXT UNIQUE,
  address TEXT,
  city TEXT,
  state TEXT,
  postal_code TEXT,
  country TEXT,
  phone TEXT,
  website TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Add foreign key constraint
ALTER TABLE public.users ADD CONSTRAINT users_organization_fk 
  FOREIGN KEY (organization_id) REFERENCES public.organizations(id) ON DELETE SET NULL;

-- ===== ELECTRICAL ASSETS =====
CREATE TABLE IF NOT EXISTS public.electrical_assets (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  asset_type TEXT NOT NULL, -- e.g., "Distribution Panel", "Motor", "Transformer"
  asset_name TEXT NOT NULL,
  model_number TEXT,
  serial_number TEXT UNIQUE,
  manufacturer TEXT,
  installation_date DATE,
  location TEXT NOT NULL,
  voltage_rating INTEGER, -- in volts
  power_rating DECIMAL(10, 2), -- in kW
  status TEXT DEFAULT 'active', -- active, inactive, retired
  risk_level TEXT DEFAULT 'medium', -- low, medium, high
  notes TEXT,
  created_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===== COMPLIANCE STANDARDS =====
CREATE TABLE IF NOT EXISTS public.compliance_standards (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  standard_code TEXT UNIQUE NOT NULL, -- e.g., "NEC-2023", "IEC-60204"
  standard_name TEXT NOT NULL,
  description TEXT,
  version TEXT,
  issued_date DATE,
  expiry_date DATE,
  jurisdiction TEXT, -- e.g., "USA", "International", "EU"
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Compliance requirements (specific rules within standards)
CREATE TABLE IF NOT EXISTS public.compliance_requirements (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  standard_id UUID NOT NULL REFERENCES public.compliance_standards(id) ON DELETE CASCADE,
  requirement_code TEXT NOT NULL, -- e.g., "NEC-110.1"
  description TEXT NOT NULL,
  severity TEXT DEFAULT 'medium', -- low, medium, high, critical
  testing_method TEXT,
  acceptance_criteria TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===== INSPECTIONS =====
CREATE TABLE IF NOT EXISTS public.inspections (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  asset_id UUID NOT NULL REFERENCES public.electrical_assets(id) ON DELETE CASCADE,
  inspection_date DATE NOT NULL,
  inspector_id UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  standard_id UUID NOT NULL REFERENCES public.compliance_standards(id) ON DELETE RESTRICT,
  status TEXT DEFAULT 'pending', -- pending, in-progress, completed, cancelled
  inspection_type TEXT, -- routine, maintenance, incident-response
  findings TEXT,
  inspector_notes TEXT,
  next_inspection_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Inspection checklist items
CREATE TABLE IF NOT EXISTS public.inspection_checklists (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  inspection_id UUID NOT NULL REFERENCES public.inspections(id) ON DELETE CASCADE,
  requirement_id UUID NOT NULL REFERENCES public.compliance_requirements(id) ON DELETE RESTRICT,
  compliance_status TEXT, -- pass, fail, not-applicable, pending
  notes TEXT,
  images_url TEXT[], -- Array of image URLs
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===== NON-COMPLIANCES =====
CREATE TABLE IF NOT EXISTS public.non_compliances (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  inspection_id UUID NOT NULL REFERENCES public.inspections(id) ON DELETE CASCADE,
  requirement_id UUID NOT NULL REFERENCES public.compliance_requirements(id) ON DELETE RESTRICT,
  asset_id UUID NOT NULL REFERENCES public.electrical_assets(id) ON DELETE CASCADE,
  severity TEXT NOT NULL, -- low, medium, high, critical
  description TEXT NOT NULL,
  root_cause TEXT,
  corrective_action TEXT,
  target_completion_date DATE,
  actual_completion_date DATE,
  status TEXT DEFAULT 'open', -- open, in-progress, resolved, closed
  assigned_to UUID REFERENCES public.users(id) ON DELETE SET NULL,
  created_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Non-compliance follow-ups
CREATE TABLE IF NOT EXISTS public.non_compliance_follow_ups (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  non_compliance_id UUID NOT NULL REFERENCES public.non_compliances(id) ON DELETE CASCADE,
  follow_up_date DATE NOT NULL,
  status TEXT, -- pending, completed, overdue
  notes TEXT,
  evidence_url TEXT,
  verified_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===== CERTIFICATIONS =====
CREATE TABLE IF NOT EXISTS public.certifications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  inspection_id UUID NOT NULL REFERENCES public.inspections(id) ON DELETE CASCADE,
  asset_id UUID NOT NULL REFERENCES public.electrical_assets(id) ON DELETE CASCADE,
  certificate_number TEXT UNIQUE NOT NULL,
  issue_date DATE NOT NULL,
  expiry_date DATE,
  status TEXT DEFAULT 'active', -- active, expired, revoked
  issued_by UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  remarks TEXT,
  certificate_file_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===== AUDIT TRAIL =====
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  table_name TEXT,
  record_id UUID,
  old_values JSONB,
  new_values JSONB,
  ip_address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===== DOCUMENTS =====
CREATE TABLE IF NOT EXISTS public.documents (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL, -- inspection-report, certification, standard-doc
  related_asset_id UUID REFERENCES public.electrical_assets(id) ON DELETE CASCADE,
  related_inspection_id UUID REFERENCES public.inspections(id) ON DELETE CASCADE,
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_size INTEGER,
  uploaded_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ===== INDEXES FOR PERFORMANCE =====
CREATE INDEX idx_users_organization_id ON public.users(organization_id);
CREATE INDEX idx_users_role ON public.users(role);
CREATE INDEX idx_electrical_assets_organization_id ON public.electrical_assets(organization_id);
CREATE INDEX idx_electrical_assets_status ON public.electrical_assets(status);
CREATE INDEX idx_inspections_organization_id ON public.inspections(organization_id);
CREATE INDEX idx_inspections_asset_id ON public.inspections(asset_id);
CREATE INDEX idx_inspections_status ON public.inspections(status);
CREATE INDEX idx_inspections_inspector_id ON public.inspections(inspector_id);
CREATE INDEX idx_non_compliances_inspection_id ON public.non_compliances(inspection_id);
CREATE INDEX idx_non_compliances_status ON public.non_compliances(status);
CREATE INDEX idx_non_compliances_severity ON public.non_compliances(severity);
CREATE INDEX idx_certifications_inspection_id ON public.certifications(inspection_id);
CREATE INDEX idx_certifications_asset_id ON public.certifications(asset_id);
CREATE INDEX idx_documents_organization_id ON public.documents(organization_id);

-- ===== ROW LEVEL SECURITY (RLS) =====
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.electrical_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.compliance_standards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.compliance_requirements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inspections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inspection_checklists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.non_compliances ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.non_compliance_follow_ups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view their own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admins can view all users in their organization" ON public.users
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for organizations
CREATE POLICY "Users can view their organization" ON public.organizations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.organization_id = organizations.id AND users.id = auth.uid()
    )
  );

-- RLS Policies for electrical_assets
CREATE POLICY "Users can view assets from their organization" ON public.electrical_assets
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.organization_id = electrical_assets.organization_id AND users.id = auth.uid()
    )
  );

CREATE POLICY "Users can insert assets to their organization" ON public.electrical_assets
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.organization_id = electrical_assets.organization_id AND users.id = auth.uid()
        AND users.role IN ('admin', 'inspector')
    )
  );

-- RLS Policies for inspections
CREATE POLICY "Users can view inspections from their organization" ON public.inspections
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.organization_id = inspections.organization_id AND users.id = auth.uid()
    )
  );

CREATE POLICY "Inspectors can create inspections" ON public.inspections
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.id = auth.uid() AND users.role IN ('admin', 'inspector')
    )
  );

-- RLS Policies for non_compliances
CREATE POLICY "Users can view non-compliances from their organization" ON public.non_compliances
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users u
      JOIN public.inspections i ON u.organization_id = i.organization_id
      WHERE u.id = auth.uid() AND i.id = non_compliances.inspection_id
    )
  );

-- RLS Policies for compliance_standards (public read)
CREATE POLICY "Everyone can view active compliance standards" ON public.compliance_standards
  FOR SELECT USING (is_active = TRUE);

-- RLS Policies for audit_logs
CREATE POLICY "Admins can view audit logs" ON public.audit_logs
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE users.id = auth.uid() AND users.role = 'admin'
    )
  );

-- ===== SEED DATA: COMPLIANCE STANDARDS =====
INSERT INTO public.compliance_standards (standard_code, standard_name, description, version, issued_date, jurisdiction, is_active)
VALUES
  ('NEC-2023', 'National Electrical Code 2023', 'US standard for electrical installation', '2023', '2023-01-01', 'USA', TRUE),
  ('IEC-60204-1', 'IEC 60204-1:2016', 'Safety of machinery - Electrical equipment', '2016', '2016-06-01', 'International', TRUE),
  ('AS-3000', 'Australian Standard 3000', 'Electrical installations', '2018', '2018-01-01', 'Australia', TRUE),
  ('BS-7909', 'BS 7909:2020', 'Code of practice for temporary electrical systems', '2020', '2020-01-01', 'UK', TRUE),
  ('EN-50110-1', 'EN 50110-1:2013', 'Operation of electrical installations', '2013', '2013-12-01', 'EU', TRUE);

-- ===== SEED DATA: COMPLIANCE REQUIREMENTS =====
INSERT INTO public.compliance_requirements (standard_id, requirement_code, description, severity, testing_method, acceptance_criteria)
SELECT id, 'NEC-110.1', 'Electrical equipment shall have a working space', 'high', 'Visual inspection', 'Minimum clearance maintained as per code'
FROM public.compliance_standards WHERE standard_code = 'NEC-2023'
UNION ALL
SELECT id, 'NEC-110.26', 'Working space around electrical equipment', 'high', 'Measurement', 'Width and depth requirements met'
FROM public.compliance_standards WHERE standard_code = 'NEC-2023'
UNION ALL
SELECT id, 'IEC-60204-1-5.3', 'Emergency stop devices must be provided', 'critical', 'Functional test', 'Stop device functions properly'
FROM public.compliance_standards WHERE standard_code = 'IEC-60204-1'
UNION ALL
SELECT id, 'IEC-60204-1-6.2', 'Circuit protection devices', 'high', 'Electrical test', 'Protection settings within tolerance'
FROM public.compliance_standards WHERE standard_code = 'IEC-60204-1'
UNION ALL
SELECT id, 'AS-3000-1.7.1', 'Main switch accessibility', 'high', 'Visual inspection', 'Switch easily accessible and operable'
FROM public.compliance_standards WHERE standard_code = 'AS-3000'
UNION ALL
SELECT id, 'BS-7909-4.2', 'RCD protection for temporary circuits', 'critical', 'Electrical test', 'RCD operates within 30ms at rated current'
FROM public.compliance_standards WHERE standard_code = 'BS-7909'
UNION ALL
SELECT id, 'EN-50110-1-6.1', 'Switching operations and procedures', 'medium', 'Documentation review', 'Documented procedures available'
FROM public.compliance_standards WHERE standard_code = 'EN-50110-1';
