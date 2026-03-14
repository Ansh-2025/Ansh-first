# ECMS Demo Mode Guide

## Overview
The ECMS platform has been configured to run in **Demo Mode**, which completely bypasses authentication and provides instant access to all test accounts. This allows you to explore the full functionality without managing Supabase credentials.

## Quick Start

### Option 1: Quick Demo (Fastest)
1. Visit the home page: `http://localhost:3000/`
2. Click the prominent **"Quick Demo"** button (green button)
3. Select any role: **Admin**, **Inspector**, **Client**, or **Auditor**
4. You'll be instantly logged in and redirected to the dashboard

### Option 2: Demo Login Page
1. Navigate to: `http://localhost:3000/demo-login`
2. Choose your role with the visual role cards
3. Click "Login as [Role]" button
4. Dashboard loads immediately

### Option 3: Traditional Login
1. Go to `http://localhost:3000/login`
2. Use any of these demo credentials:
   - **Admin**: admin@ecms.test / AdminTest@123
   - **Inspector**: inspector@ecms.test / InspectorTest@123
   - **Client**: client@ecms.test / ClientTest@123
   - **Auditor**: auditor@ecms.test / AuditorTest@123

## Test Accounts Available

### Admin Account
- **Email**: admin@ecms.test
- **Role**: Full system access
- **Features Access**: All modules, user management, system settings

### Inspector Account
- **Email**: inspector@ecms.test
- **Role**: Conduct inspections and report issues
- **Features Access**: Inspections, non-conformities, checklist management

### Client Account
- **Email**: client@ecms.test
- **Role**: Manage their own assets and view compliance
- **Features Access**: Assets, my inspections, certificates

### Auditor Account
- **Email**: auditor@ecms.test
- **Role**: Audit trails and compliance reporting
- **Features Access**: Reports, audit trails, analytics, certificates

## Features by Role

### Admin Features
- ✅ Manage all electrical assets
- ✅ Schedule and monitor inspections
- ✅ Track all non-conformities
- ✅ View and manage compliance standards
- ✅ Generate compliance reports
- ✅ Issue certificates
- ✅ Full system analytics

### Inspector Features
- ✅ View assigned inspections
- ✅ Conduct inspections with checklist
- ✅ Report non-conformities
- ✅ Complete inspection documentation
- ✅ View assigned assets

### Client Features
- ✅ Create and manage electrical assets
- ✅ Schedule inspections
- ✅ View inspection results
- ✅ Download compliance certificates
- ✅ View asset compliance status

### Auditor Features
- ✅ View all audit trails
- ✅ Generate compliance reports
- ✅ View certification history
- ✅ Analytics and statistics
- ✅ Export compliance data

## How It Works

### Authentication Flow (Demo Mode)
1. All routes are accessible without authentication checks
2. User sessions are stored in **localStorage** as mock data
3. No actual database authentication required
4. Role-based access control is simulated based on user role

### Data Storage
- **Current Session**: localStorage (`mock_user` key)
- **Mock Data**: Generated dynamically with realistic ranges
- **Persistence**: Session persists during the browser session
- **Logout**: Clears mock session and returns to home page

## Navigation

### From Home Page
- Click **"Quick Demo"** → Instant role selection
- Click **"Sign In"** → Traditional login form
- Click **"Setup Demo"** → Account setup instructions

### From Any Page
- Dashboard shows role-specific content
- Navigation menu adapts to user role
- Logout available in header (redirects to home)

### Key Routes
- `/` - Home page
- `/demo-login` - Quick demo selector
- `/login` - Login form
- `/dashboard` - Main dashboard (requires user)
- `/assets` - Asset management
- `/inspections` - Inspection management
- `/non-conformities` - Non-conformity tracking
- `/certificates` - Certificate management
- `/reports` - Analytics and reports

## Testing Scenarios

### Scenario 1: Admin Workflow
1. Login as Admin
2. Navigate to Assets → Create a new asset
3. Go to Inspections → Schedule inspection for the asset
4. Switch roles to Inspector → Complete the inspection
5. View non-conformities created during inspection

### Scenario 2: Inspector Workflow
1. Login as Inspector
2. View "My Inspections" dashboard widget
3. Open an inspection → Complete checklist
4. Report non-conformities
5. Submit inspection

### Scenario 3: Client Workflow
1. Login as Client
2. View my assets
3. Schedule inspection for an asset
4. Monitor inspection status
5. Download certificate when ready

### Scenario 4: Auditor Workflow
1. Login as Auditor
2. View compliance analytics
3. Generate audit trail report
4. Check certificate history
5. Export compliance statistics

## Troubleshooting

### Issue: Can't login with credentials
**Solution**: Use the Quick Demo button instead - it's the fastest way to access the system

### Issue: Session lost after page refresh
**Solution**: Mock session is stored in localStorage. If cleared, login again using Quick Demo.

### Issue: Features not appearing for my role
**Solution**: Some features might not have backend data in demo mode. The UI is fully functional, but displays mock data.

### Issue: Want to create real accounts?
**Solution**: Go to `/signup` page to create a new account with custom credentials.

## Switching Roles

To test different roles:
1. Click your name in the header → Logout
2. Return to home page
3. Click "Quick Demo" again
4. Select a different role
5. Explore features for that role

## Development Notes

- Demo mode is active in `lib/auth-context.tsx`
- Middleware bypass is in `middleware.ts`
- Mock user data defined in auth context
- All pages check for `useAuth()` hook
- No actual Supabase operations in demo mode
- Data is randomly generated for realistic appearance

## When Ready for Production

To switch from Demo Mode to Production:
1. Remove mock auth from `lib/auth-context.tsx`
2. Re-enable middleware authentication in `middleware.ts`
3. Implement real Supabase authentication
4. Update API routes to use real database operations
5. Remove localStorage-based sessions

---

**Happy Testing!** 🚀

For questions or issues, refer to the in-app help or documentation.
