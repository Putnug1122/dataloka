<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class DokumentasiController extends Controller
{
    public function index()
    {
        return Inertia::render('dokumentasi');
    }
}
