<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class IKUController extends Controller
{
    public function index()
    {
        return Inertia::render('iku');
    }
}
