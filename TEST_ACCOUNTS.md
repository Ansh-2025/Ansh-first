# ECMS Test Accounts

## Quick Setup

To create test accounts in your Supabase database, call the seed endpoint with the authorization token:

```bash
curl -X POST http://localhost:3000/api/seed-test-accounts \
  -H "Authorization: Bearer YOUR_SEED_ACCOUNTS_SECRET" \
  -H "Content-Type: application/json"
```

Replace `YOUR_SEED_ACCOUNTS_SECRET` with the value from your environment variables.

---

## Test Account Credentials

### Admin Account
- **Email**: admin@ecms.test
- **Password**: AdminTest@123
- **Role**: Admin
- **Permissions**: Full system access, manage users, view all data

### Inspector Account
- **Email**: inspector@ecms.test
- **Password**: InspectorTest@123
- **Role**: Inspector
- **Permissions**: Conduct inspections, report non-conformities, view assigned tasks

### Client Account
- **Email**: client@ecms.test
- **Password**: ClientTest@123
- **Role**: Client
- **Permissions**: View own assets, schedule inspections, view certificates

### Auditor Account
- **Email**: auditor@ecms.test
- **Password**: AuditorTest@123
- **Role**: Auditor
- **Permissions**: View audit trails, generate reports, track compliance history

---

## How to Create Test Accounts

### Option 1: Using the Seed Endpoint (Recommended)

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Make a POST request to the seed endpoint with your SEED_ACCOUNTS_SECRET:
   ```bash
   curl -X POST http://localhost:3000/api/seed-test-accounts \
     -H "Authorization: Bearer YOUR_SEED_ACCOUNTS_SECRET"
   ```

3. The response will show all created accounts and their status

### Option 2: Manual Signup

Visit the signup page (`/signup`) and manually create accounts with the credentials above.

### Option 3: Direct Database Insertion

Use the Supabase dashboard to directly insert users into the `users` table after creating auth accounts through Supabase auth.

---

## Testing Each Role

### Admin Testing
1. Login with `admin@ecms.test` / `AdminTest@123`
2. Access the dashboard
3. Create electrical assets
4. Manage inspections
5. View all system data

### Inspector Testing
1. Login with `inspector@ecms.test` / `InspectorTest@123`
2. View assigned inspections
3. Complete inspection checklists
4. Report non-conformities
5. Submit inspection results

### Client Testing
1. Login with `client@ecms.test` / `ClientTest@123`
2. View your assets
3. Schedule inspections
4. View non-conformities
5. Check compliance certificates

### Auditor Testing
1. Login with `auditor@ecms.test` / `AuditorTest@123`
2. View audit trails
3. Generate compliance reports
4. Track certification history

---

## Environment Variables Required

Make sure these are set in your `.env.local` or Vercel project settings:

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key (needed for seeding)
- `SEED_ACCOUNTS_SECRET` - A secret token to authorize the seed endpoint

---

## Troubleshooting

**Error: "Email already exists"**
- The accounts have already been created. You can delete them from Supabase auth dashboard and try again.

**Error: "Unauthorized"**
- Check that your SEED_ACCOUNTS_SECRET environment variable is set correctly and matches the authorization header.

**Error: "Missing Supabase credentials"**
- Ensure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set in your environment.

---

## Notes

- All test accounts have email confirmation enabled by default
- Passwords follow security best practices and should be changed after initial testing
- Test accounts are marked as "active" in the system
- Feel free to modify test account credentials in `/app/api/seed-test-accounts/route.ts`
