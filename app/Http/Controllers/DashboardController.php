<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        $totalChallenges = $user->challenges()
            ->whereNull('group_id')
            ->count();

        $totalCompletedDays = $user->progress
            ->sum(function ($progress) {

                $days = $progress->days;

                if (is_string($days)) {
                    $days = json_decode($days, true);
                }

                return collect($days)->filter()->count();
            });

        $streak = 0; 

        $leaderboard = \App\Models\User::with('progress')
            ->get()
            ->map(function($user){

                $score = $user->progress->sum(function($p){
                    return collect($p->days ?? [])->filter()->count();
                });

                return [
                    'id'=>$user->id,
                    'name'=>$user->name,
                    'score'=>$score
                ];
            })
            ->sortByDesc('score')
            ->values();

        return \Inertia\Inertia::render('Dashboard',[
            'totalChallenges' => $totalChallenges,
            'totalCompletedDays' => $totalCompletedDays,
            'streak' => $streak,
            'leaderboard'=>$leaderboard
        ]);
    }
}