# Admin Panel Setup Guide

## Running Migrations

To add the role column to the users table, run:

```bash
php artisan migrate
```

This will:
- Add a `role` column to the `users` table with default value 'user'
- Set existing users to have 'user' role

## User Roles

The system supports three roles:
- **user**: Regular user (default)
- **admin**: Administrator with full access to admin panel
- **operator**: Operator role (for future use with organization-specific access)

## Setting a User as Admin

### Option 1: Using Tinker

```bash
php artisan tinker
```

Then run:
```php
$user = App\Models\User::where('email', 'your-email@example.com')->first();
$user->role = 'admin';
$user->save();
```

### Option 2: Using Database Seeder

The seeder already creates an admin user with email `admin@example.com` and password `password`.

Run:
```bash
php artisan db:seed
```

### Option 3: Direct Database Update

```sql
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```

## Testing Admin Access

1. **Login as admin user**:
   - Email: `admin@example.com`
   - Password: `password` (if using seeder)

2. **Access admin panel**:
   - Navigate to `/admin`
   - You should see the admin panel with tabs for Categories, Indicators, Values, and Testimonials

3. **Test unauthorized access**:
   - Login as a regular user (role: 'user')
   - Try to access `/admin`
   - You should be redirected to `/unauthorized` page

## Middleware

The admin routes are protected by:
- `auth`: User must be authenticated
- `verified`: User email must be verified (if email verification is enabled)
- `admin`: User must have 'admin' role

## Unauthorized Page

If a non-admin user tries to access admin routes, they will be redirected to `/unauthorized` which displays a friendly error message.

## User Model Methods

The `User` model includes helper methods:
- `isAdmin()`: Returns true if user role is 'admin'
- `isOperator()`: Returns true if user role is 'operator'
- `isAdminOrOperator()`: Returns true if user role is 'admin' or 'operator'
