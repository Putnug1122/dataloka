<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class GeografisController extends Controller
{
    public function index()
    {
        return Inertia::render('geografis');
    }
}
