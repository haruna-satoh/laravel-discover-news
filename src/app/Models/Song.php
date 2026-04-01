<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Song extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'year',
        'month',
        'type',
        'members',
        'tags',
        'youtube',
        'description',
    ];

    protected $casts = [
        'tags' => 'array',
    ];
}
