<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Song;

class SongController extends Controller
{
    public function index() {
    $songs = Song::all();

    return view('songs.index', compact('songs'));
    }

    public function create() {
        return view('songs.create');
    }

    public function store(Request $request) {
        song::create($request->all());

        return redirect('/song');
    }
}