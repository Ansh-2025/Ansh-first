#!/usr/bin/env python3
import os
import sys
from supabase import create_client, Client
from supabase.lib.auth import Admin

# Get environment variables
SUPABASE_URL = os.environ.get('NEXT_PUBLIC_SUPABASE_URL')
SUPABASE_SERVICE_KEY = os.environ.get('SUPABASE_SERVICE_ROLE_KEY')

if not SUPABASE_URL or not SUPABASE_SERVICE_KEY:
    print("ERROR: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY environment variables are required")
    sys.exit(1)

# Initialize Supabase client with service role key
supabase: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

# Test accounts to create
test_accounts = [
    {
        "email": "admin@ecms.test",
        "password": "AdminTest123!@#",
        "role": "admin",
        "name": "Admin User",
        "description": "System Administrator"
    },
    {
        "email": "inspector@ecms.test",
        "password": "InspectorTest123!@#",
        "role": "inspector",
        "name": "Inspector User",
        "description": "Electrical Inspector"
    },
    {
        "email": "client@ecms.test",
        "password": "ClientTest123!@#",
        "role": "client",
        "name": "Client User",
        "description": "Building Owner/Client"
    },
    {
        "email": "auditor@ecms.test",
        "password": "AuditorTest123!@#",
        "role": "auditor",
        "name": "Auditor User",
        "description": "Compliance Auditor"
    }
]

print("Creating test accounts...")
print("-" * 60)

for account in test_accounts:
    try:
        # Create auth user
        user = supabase.auth.admin.create_user(
            email=account["email"],
            password=account["password"],
            email_confirm=True
        )
        
        print(f"✓ Created user: {account['email']}")
        
        # Insert user profile
        supabase.table('user_profiles').insert({
            "id": user.user.id,
            "email": account["email"],
            "name": account["name"],
            "role": account["role"],
            "department": account["description"],
            "created_at": "now()",
            "updated_at": "now()"
        }).execute()
        
        print(f"  Password: {account['password']}")
        print(f"  Role: {account['role']}")
        print()
        
    except Exception as e:
        print(f"✗ Error creating {account['email']}: {str(e)}")
        print()

print("-" * 60)
print("Test account creation completed!")
print("\nLogin Credentials:")
print("=" * 60)
for account in test_accounts:
    print(f"\nEmail: {account['email']}")
    print(f"Password: {account['password']}")
    print(f"Role: {account['role']}")
