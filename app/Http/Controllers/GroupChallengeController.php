<?php

namespace App\Http\Controllers;

use App\Models\Group;
use App\Models\Challenge;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\ChallengeUserProgress;


class GroupChallengeController extends Controller
{
    public function store(Request $request, $groupId)
    {
        $group = Group::findOrFail($groupId);

        if ($group->owner_id !== auth()->id()) {
            abort(403);
        }

        $request->validate([
            'title' => 'required',
            'target' => 'required|integer'
        ]);


        // Challenge::create([
        //     'user_id' => auth()->id(),
        //     'group_id' => $groupId,
        //     'title' => $request->title,
        //     'target' => $request->target,
        //     'reward' => $request->reward,
        //     'days' => array_fill(0,30,false),
        //     // 'days' => json_encode(array_fill(0,30,false)),
        //     'start_date' => now()
        // ]);
        $challenge = Challenge::create([
            'user_id' => auth()->id(),
            'title' => $request->title,
            'target' => $request->target,
            'reward' => $request->reward,
            // 'days' => array_fill(0,30,false),
            'group_id' => $groupId ?? null,
            'start_date' => now()->toDateString()
        ]);

        ChallengeUserProgress::create([
            'challenge_id' => $challenge->id,
            'user_id' => auth()->id(),
            'days' => array_fill(0, 30, false)
        ]);

        if ($challenge->group_id) {

            $group = Group::with('users')->find($challenge->group_id);

            foreach ($group->users as $user) {

                ChallengeUserProgress::firstOrCreate([
                    'challenge_id' => $challenge->id,
                    'user_id' => $user->id
                ],[
                    'days' => array_fill(0, 30, false)
                ]);

            }

        }


        return back();
    }
}
