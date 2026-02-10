<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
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
}

