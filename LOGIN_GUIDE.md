# Login Troubleshooting & Account Creation Guide

## Quick Solution

If you're unable to login with test accounts, follow these steps:

### Step 1: Visit the Setup Page
1. Go to `http://localhost:3000`
2. Click the **"Setup Demo"** button
3. On the setup page, click **"Create Test Accounts"**
4. This will create 4 test accounts automatically

### Step 2: Use the Generated Credentials
After accounts are created, you'll see a list of created accounts. Use any of them to login:
- **Admin**: admin@ecms.test / AdminTest@123
- **Inspector**: inspector@ecms.test / InspectorTest@123  
- **Client**: client@ecms.test / ClientTest@123
- **Auditor**: auditor@ecms.test / AuditorTest@123

## What We Fixed

### Issue Analysis
The original login flow had the following issues:

1. **Session Not Properly Set**: After authentication, the Supabase session wasn't being properly set on the client side
2. **User Profile Mapping**: User profile data wasn't being properly structured for the auth context
3. **Missing Error Debugging**: Errors weren't being logged properly for troubleshooting

### Solutions Implemented

1. **Enhanced Auth Context** (`lib/auth-context.tsx`)
   - Now properly sets the Supabase session after successful authentication
   - Correctly maps user profile data from API response
   - Updates user state immediately after successful signin

2. **Improved API Response** (`app/api/auth/signin/route.ts`)
   - Returns properly structured user and session data
   - Includes detailed error logging for debugging
   - Sends complete session token information

3. **Test Account Setup Page** (`app/setup/page.tsx`)
   - One-click account creation with proper error handling
   - Visual feedback for account creation status
   - Easy access to test credentials

4. **Login Page Enhancements** (`app/login/page.tsx`)
   - Display test credentials for easy reference
   - Link to debug endpoint to verify users exist
   - Clear error messages for troubleshooting

5. **Debug Endpoint** (`app/api/debug/check-users/route.ts`)
   - View all created user profiles
   - Verify database connectivity
   - Helps diagnose account creation issues

## Testing Steps

### Option A: Setup Page (Easiest)
1. Visit `http://localhost:3000`
2. Click "Setup Demo"
3. Click "Create Test Accounts"
4. Use any generated credential to login

### Option B: Manual Signup
1. Visit `http://localhost:3000/signup`
2. Enter test credentials:
   - Email: `testuser@ecms.test`
   - Password: `TestUser@123`
   - First Name: `Test`
   - Last Name: `User`
   - Role: Select any role
3. Click Sign Up
4. You'll be logged in automatically

### Option C: Check Existing Accounts
1. Visit `http://localhost:3000/login`
2. Click "Check registered users" link
3. View all created user profiles in the database

## File Changes Summary

- ✅ `lib/auth-context.tsx` - Fixed session management
- ✅ `app/api/auth/signin/route.ts` - Improved response structure
- ✅ `app/setup/page.tsx` - New setup/seeding page
- ✅ `app/login/page.tsx` - Added test credentials display
- ✅ `app/api/debug/check-users/route.ts` - Debug endpoint
- ✅ `app/api/seed-test-accounts/route.ts` - Fixed table reference
- ✅ `SETUP_GUIDE.md` - Comprehensive setup documentation

## If You Still Have Issues

### Check 1: Verify Supabase Connection
1. Visit `/api/debug/check-users`
2. Should show list of user profiles
3. If error, check Supabase environment variables

### Check 2: Verify Database Schema
1. Go to Supabase dashboard
2. Check `user_profiles` table exists
3. Check `user_profiles` has columns: id, email, first_name, last_name, role

### Check 3: Create Account Manually
1. Visit `/signup` page
2. Sign up with new credentials
3. Should create auth user + profile automatically
4. Then login with those credentials

### Check 4: Review Browser Console
1. Press F12 to open Developer Tools
2. Go to Console tab
3. Try logging in
4. Look for error messages
5. Share error messages if you need help

## Need More Help?

1. **Setup Page**: Go to `http://localhost:3000/setup` - interactive account creation
2. **Debug Endpoint**: Check `http://localhost:3000/api/debug/check-users` - verify accounts exist
3. **Signup Page**: Go to `http://localhost:3000/signup` - create accounts manually
4. **Documentation**: Read `SETUP_GUIDE.md` for detailed troubleshooting
