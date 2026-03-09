<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use Inertia\Inertia;

class ActivityController extends Controller
{
    public function feed()
{
    $groupIds = auth()->user()->groups->pluck('id');

    $activities = Activity::with('user')
        ->whereIn('user_id', function($q) use ($groupIds) {
            $q->select('user_id')
              ->from('group_user')
              ->whereIn('group_id', $groupIds);
        })
        ->latest()
        ->limit(30)
        ->get();

    return Inertia::render('Feed/Index', [
        'activities' => $activities
    ]);
}
}
