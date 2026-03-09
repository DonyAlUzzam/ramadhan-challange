<?php

namespace App\Models;
use App\Models\ChallengeUserProgress;

use Illuminate\Database\Eloquent\Model;

class Challenge extends Model
{
    protected $fillable = [
        'user_id',
        'group_id',
        'title',
        'target',
        'reward',
        'days',
        'start_date'
    ];

    protected $casts = [
        'days' => 'array',
        'start_date' => 'date'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function group()
    {
        return $this->belongsTo(Group::class);
    }

    public function progress()
    {
        return $this->hasMany(ChallengeUserProgress::class);
    }

    public function progresses()
    {
        return $this->hasMany(\App\Models\ChallengeUserProgress::class,'challenge_id');
    }
}