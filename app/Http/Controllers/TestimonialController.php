<?php

namespace App\Http\Controllers;

use App\Models\Testimonial;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Inertia\Inertia;

class TestimonialController extends Controller
{
    public function index()
    {
        return Inertia::render('testimonials');
    }

    public function api(Request $request): JsonResponse
    {
        try {
            $page = (int) $request->get('page', 1);
            $limit = (int) $request->get('limit', 12);
            $fetchApprovedOnly = $request->get('approved', 'true') !== 'false';

            $offset = ($page - 1) * $limit;

            $query = Testimonial::where('is_active', true);

            if ($fetchApprovedOnly) {
                $query->where('is_approved', true);
            }

            $testimonials = $query->orderBy('created_at', 'desc')
                ->limit($limit)
                ->offset($offset)
                ->get();

            $totalItems = $query->count();
            $totalPages = (int) ceil($totalItems / $limit);
            $hasMore = $page < $totalPages;

            return response()->json([
                'data' => $testimonials,
                'pagination' => [
                    'currentPage' => $page,
                    'totalPages' => $totalPages,
                    'totalItems' => $totalItems,
                    'itemsPerPage' => $limit,
                    'hasMore' => $hasMore,
                ],
            ]);
        } catch (\Exception $e) {
            \Log::error('Error fetching testimonials: ' . $e->getMessage());
            return response()->json(
                ['error' => 'Failed to fetch testimonials'],
                500
            );
        }
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'description' => 'required|string|max:1000',
            'rating' => 'required|integer|min:1|max:5',
        ]);

        $testimonial = Testimonial::create([
            'name' => trim($validated['name']),
            'description' => trim($validated['description']),
            'rating' => $validated['rating'],
            'is_approved' => false, // Requires admin approval
            'is_active' => true,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Testimonial submitted successfully! It will be reviewed before being published.',
            'data' => $testimonial,
        ], 201);
    }
}
