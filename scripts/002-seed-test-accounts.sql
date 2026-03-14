-- Create test admin account
-- Email: admin@ecms.test
-- Password: Admin@Test123
-- Role: Admin

INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  invited_at,
  confirmation_token,
  confirmation_sent_at,
  recovery_token,
  recovery_sent_at,
  email_change_token_new,
  email_change_token_sent_at,
  last_sign_in_at,
  raw_app_meta_data,
  raw_user_meta_data,
  is_super_admin,
  created_at,
  updated_at,
  phone,
  phone_confirmed_at,
  phone_change_token,
  phone_change_sent_at,
  email_change_token_current,
  email_change_confirmed_at,
  banned_until,
  reauthentication_token,
  reauthentication_sent_at,
  is_sso_user
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'admin@ecms.test',
  crypt('Admin@Test123', gen_salt('bf')),
  now(),
  now(),
  '',
  now(),
  '',
  now(),
  '',
  now(),
  now(),
  '{"provider":"email","providers":["email"]}',
  '{}',
  false,
  now(),
  now(),
  NULL,
  NULL,
  '',
  now(),
  '',
  now(),
  NULL,
  '',
  now(),
  false
) ON CONFLICT DO NOTHING;

-- Add admin profile
INSERT INTO public.profiles (
  id,
  email,
  full_name,
  role,
  company,
  created_at,
  updated_at
) 
SELECT 
  id,
  email,
  'Admin User',
  'admin',
  'ECMS Corp',
  now(),
  now()
FROM auth.users 
WHERE email = 'admin@ecms.test'
ON CONFLICT DO NOTHING;

-- Create test inspector account
-- Email: inspector@ecms.test
-- Password: Inspector@Test123
-- Role: Inspector

INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  invited_at,
  confirmation_token,
  confirmation_sent_at,
  recovery_token,
  recovery_sent_at,
  email_change_token_new,
  email_change_token_sent_at,
  last_sign_in_at,
  raw_app_meta_data,
  raw_user_meta_data,
  is_super_admin,
  created_at,
  updated_at,
  phone,
  phone_confirmed_at,
  phone_change_token,
  phone_change_sent_at,
  email_change_token_current,
  email_change_confirmed_at,
  banned_until,
  reauthentication_token,
  reauthentication_sent_at,
  is_sso_user
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'inspector@ecms.test',
  crypt('Inspector@Test123', gen_salt('bf')),
  now(),
  now(),
  '',
  now(),
  '',
  now(),
  '',
  now(),
  now(),
  '{"provider":"email","providers":["email"]}',
  '{}',
  false,
  now(),
  now(),
  NULL,
  NULL,
  '',
  now(),
  '',
  now(),
  NULL,
  '',
  now(),
  false
) ON CONFLICT DO NOTHING;

-- Add inspector profile
INSERT INTO public.profiles (
  id,
  email,
  full_name,
  role,
  company,
  created_at,
  updated_at
) 
SELECT 
  id,
  email,
  'Test Inspector',
  'inspector',
  'ECMS Corp',
  now(),
  now()
FROM auth.users 
WHERE email = 'inspector@ecms.test'
ON CONFLICT DO NOTHING;

-- Create test client account
-- Email: client@ecms.test
-- Password: Client@Test123
-- Role: Client

INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  invited_at,
  confirmation_token,
  confirmation_sent_at,
  recovery_token,
  recovery_sent_at,
  email_change_token_new,
  email_change_token_sent_at,
  last_sign_in_at,
  raw_app_meta_data,
  raw_user_meta_data,
  is_super_admin,
  created_at,
  updated_at,
  phone,
  phone_confirmed_at,
  phone_change_token,
  phone_change_sent_at,
  email_change_token_current,
  email_change_confirmed_at,
  banned_until,
  reauthentication_token,
  reauthentication_sent_at,
  is_sso_user
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'client@ecms.test',
  crypt('Client@Test123', gen_salt('bf')),
  now(),
  now(),
  '',
  now(),
  '',
  now(),
  '',
  now(),
  now(),
  '{"provider":"email","providers":["email"]}',
  '{}',
  false,
  now(),
  now(),
  NULL,
  NULL,
  '',
  now(),
  '',
  now(),
  NULL,
  '',
  now(),
  false
) ON CONFLICT DO NOTHING;

-- Add client profile
INSERT INTO public.profiles (
  id,
  email,
  full_name,
  role,
  company,
  created_at,
  updated_at
) 
SELECT 
  id,
  email,
  'Test Client',
  'client',
  'ECMS Corp',
  now(),
  now()
FROM auth.users 
WHERE email = 'client@ecms.test'
ON CONFLICT DO NOTHING;
