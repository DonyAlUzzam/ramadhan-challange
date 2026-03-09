<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChallengeUserProgress extends Model
{
    protected $fillable = [
        'challenge_id',
        'user_id',
        'days'
    ];

    protected $casts = [
        'days' => 'array'
    ];

    public function challenge()
    {
        return $this->belongsTo(Challenge::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}