<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use App\Models\Group;

class LeaderboardController extends Controller
{
    public function index()
    {
        $users = User::with([
        'challenges' => function ($q) {
            $q->whereNull('group_id');
        },
        'progress'
    ])
    ->get()
    ->map(function ($user) {

        $challengeIds = $user->challenges->pluck('id');

        $score = $user->progress
            ->whereIn('challenge_id', $challengeIds)
            ->sum(function ($progress) {

                $days = $progress->days ?? [];

                if (is_string($days)) {
                    $days = json_decode($days, true);
                }

                if (!$days) return 0;

                return collect($days)->filter()->count();
            });

        return [
            'id' => $user->id,
            'name' => $user->name,
            'score' => $score,
        ];
    })
    ->sortByDesc('score')
    ->values()
    ->map(function ($user, $index) {

        $user['rank'] = $index + 1;

        return $user;
    });


        return Inertia::render('Leaderboard/Index', [
            'users' => $users
        ]);
    }

    public function show(Group $group)
    {
        $groupChallengeIds = $group->challenges()->pluck('id');

        $leaderboard = $group->users()
            ->with(['progress' => function ($q) use ($groupChallengeIds) {
                $q->whereIn('challenge_id', $groupChallengeIds);
            }])
            ->get()
            ->map(function ($user) {

                $score = $user->progress->sum(function ($p) {
                    return collect($p->days ?? [])->filter()->count();
                });

                return [
                    'id' => $user->id,
                    'name' => $user->name,
                    'score' => $score
                ];
            })
            ->sortByDesc('score')
            ->values();

        return Inertia::render('Groups/Show', [
            'group' => $group,
            'leaderboard' => $leaderboard
        ]);
    }
}