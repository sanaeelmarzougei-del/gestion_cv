<?php

namespace App\Http\Controllers;

use App\Models\Cv;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AiCvController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // $cvs = Cv::latest()->get();
        $cvs = Cv::query()->latest()->get();
        return Inertia::render('Cvs/Index', ['cvs' => $cvs]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
       return Inertia::render('Cvs/Create'); 
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
       $validated = $request->validate([
    'nom' => 'required|string|min:3|max:50',
    'prenom' => 'required|string|min:3|max:40',
    'email' => 'required|email|unique:users,email',
    'telephone' => 'required|regex:/^[0-9]{10}$/',
    'adresse' => 'nullable|string|max:255',
    'profil' => 'nullable|string|min:10',
    'competences' => 'nullable|string|min:5',
    'formation' => 'nullable|string|min:5',
    'experience' => 'nullable|string|min:10',
]);
Cv::create($validated);
     return redirect()->route('cvs.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Cv $cv)
    {
        return Inertia::render('Cvs/Show', ['cv' => $cv]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Cv $cv)
    {
        return Inertia::render('Cvs/Edit', ['cv' => $cv]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Cv $cv)
    {
        $validated = $request->validate([
            'nom' => 'required|string|min:2|max:50',
            'prenom' => 'required|string|min:2|max:40',
            'email' => 'required|email|unique:users,email',
            'telephone' => 'required|regex:/^[0-9]{10}$/',
        ]);
        $cv->update($validated);
        return redirect()->route('cvs.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
{
    $cv = Cv::findOrFail($id);
    $cv->delete();
    return redirect()->route('cvs.index');
}
}
