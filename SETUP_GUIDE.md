# ECMS - Setup Guide

## Quick Start

### Option 1: Using the Setup Page (Recommended)
1. Start the development server: `npm run dev`
2. Visit `http://localhost:3000`
3. Click **"Setup Demo"** button
4. Click **"Create Test Accounts"** to generate demo accounts
5. Use the provided credentials to login

### Option 2: Manual Account Creation
1. Visit `http://localhost:3000/signup`
2. Fill in the signup form with test credentials:
   - Email: `admin@ecms.test` (or any test email)
   - Password: `AdminTest@123`
   - First Name: `Admin`
   - Last Name: `User`
   - Role: Select desired role
3. Click Sign Up
4. You'll be automatically logged in and redirected to the dashboard

### Option 3: API Seeding
Make a POST request to `/api/seed-test-accounts` with proper authorization:

```bash
curl -X POST http://localhost:3000/api/seed-test-accounts \
  -H "Authorization: Bearer YOUR_SEED_ACCOUNTS_SECRET" \
  -H "Content-Type: application/json"
```

## Test Account Credentials

After creating accounts, use these credentials to test:

| Role | Email | Password | Permissions |
|------|-------|----------|-------------|
| Admin | admin@ecms.test | AdminTest@123 | Full system access, manage all resources |
| Inspector | inspector@ecms.test | InspectorTest@123 | Create/conduct inspections, report issues |
| Client | client@ecms.test | ClientTest@123 | View own assets, schedule inspections |
| Auditor | auditor@ecms.test | AuditorTest@123 | View audit trails, generate reports |

## Troubleshooting Login Issues

### Issue: "Failed to sign in" error
**Solution:**
1. Check that test accounts exist: Visit `/api/debug/check-users`
2. Verify Supabase environment variables are set correctly in `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (for admin operations)

### Issue: "Failed to fetch profile" error
**Solution:**
1. Ensure the database schema has been migrated: Check `/scripts/001-create-ecms-schema.sql`
2. Verify the `user_profiles` table exists in Supabase
3. Make sure the auth user has a corresponding profile in `user_profiles`

### Issue: Accounts not appearing after creation
**Solution:**
1. Check browser console for error messages (F12)
2. Check Supabase dashboard to verify users were created
3. Check Supabase dashboard to verify user profiles exist in `user_profiles` table
4. Try refreshing the page after account creation

## Environment Variables

Required environment variables (set in `.env.local`):

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
SEED_ACCOUNTS_SECRET=any_secret_string (for seeding)
```

## Features to Test

### Admin Dashboard
- View system statistics
- Quick actions for all modules
- Role-based dashboard

### Assets Management
- Create electrical assets
- Edit asset details
- View asset list
- Delete assets
- Filter by status and type

### Inspections
- Schedule inspections
- Assign to inspectors
- Track inspection status
- Complete inspection checklists

### Non-Conformities
- Report compliance issues
- Set severity levels
- Track resolution status
- View audit trail

### Certificates
- Generate compliance certificates
- Track certificate expiry
- View certificate history
- Export certificates

### Reports & Analytics
- View system-wide statistics
- Generate compliance reports
- Track key metrics
- Export data

## Database Schema

The system uses PostgreSQL with these key tables:

- `user_profiles` - User account information and roles
- `electrical_assets` - Equipment being managed
- `inspections` - Inspection records
- `inspection_checklist_items` - Inspection tasks
- `inspection_responses` - Answers to checklist items
- `non_conformities` - Compliance issues
- `certificates` - Compliance certificates
- `compliance_standards` - Reference standards (NEC, IEC, PED)

## Support

For issues or questions:
1. Check the debug endpoint: `/api/debug/check-users`
2. Review browser console for error messages
3. Check Supabase dashboard for data verification
4. Review application logs for server-side errors
