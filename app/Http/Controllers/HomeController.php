<?php

namespace App\Http\Controllers;

use App\Models\Testimonial;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index()
    {
        $featuredTestimonials = Testimonial::where('is_approved', true)
            ->where('is_active', true)
            ->orderBy('created_at', 'desc')
            ->limit(3)
            ->get();

        return Inertia::render('home', [
            'featuredTestimonials' => $featuredTestimonials,
        ]);
    }
}
