<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;

class UserManagementController extends Controller
{
    public function index()
    {
        return Inertia::render('super-admin/users');
    }

    public function list(Request $request)
    {
        $query = User::query();

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('name', 'like', "%{$s}%")
                  ->orWhere('email', 'like', "%{$s}%")
                  ->orWhere('organization', 'like', "%{$s}%");
            });
        }

        if ($request->filled('role')) {
            $request->validate(['role' => 'nullable|in:user,operator,admin,super_admin']);
            $query->where('role', $request->role);
        }

        $perPage = min(100, max(1, (int) $request->get('per_page', 15)));

        return response()->json(
            $query->orderBy('name')->paginate($perPage)
        );
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email',
            'password' => ['required', 'string', Password::defaults(), 'confirmed'],
            'role' => 'required|string|in:user,operator,admin,super_admin',
            'organization' => 'nullable|string|max:255',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
            'organization' => $validated['organization'] ?? null,
            'email_verified_at' => now(),
        ]);

        return response()->json($user, 201);
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'role' => 'required|string|in:user,operator,admin,super_admin',
            'organization' => 'nullable|string|max:255',
        ]);

        // Prevent locking yourself out: super_admin cannot demote themselves
        if (auth()->id() === $user->id && $user->isSuperAdmin() && $validated['role'] !== 'super_admin') {
            return response()->json([
                'message' => 'You cannot change your own super admin role.',
            ], 422);
        }

        $user->update($validated);

        return response()->json($user);
    }

    public function destroy(User $user)
    {
        // Prevent deleting yourself
        if (auth()->id() === $user->id) {
            return response()->json([
                'message' => 'You cannot delete your own account.',
            ], 422);
        }

        $user->delete();

        return response()->json(['message' => 'User deleted successfully.']);
    }
}

