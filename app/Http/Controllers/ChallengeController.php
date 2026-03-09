<?php

namespace App\Http\Controllers;

use App\Models\Challenge;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Activity;
use App\Models\ChallengeUserProgress;
use App\Models\Group;

class ChallengeController extends Controller
{

    public function index()
    {
        $user = auth()->user();

        $challenges = Challenge::with(['progresses' => function ($q) {
                $q->where('user_id', auth()->id());
            }])
            ->where(function ($q) {

                $q->where('user_id', auth()->id())

                ->orWhereHas('group.users', function ($u) {
                    $u->where('users.id', auth()->id());
                });

            })
            ->with('group')
            ->get()
            ->map(function ($challenge) {

                $progress = $challenge->progresses->first();

                $challenge->days = $progress?->days ?? [];

                return $challenge;
            });

        return Inertia::render('Manage/Index', [
            'challenges' => $challenges
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'target' => 'required|integer'
        ]);

        // Challenge::create([
        //     'user_id' => auth()->id(),
        //     'title' => $request->title,
        //     'target' => $request->target,
        //     'reward' => $request->reward,
        //     'days' => array_fill(0,30,false),
        //     'group_id' => null,
        //     'start_date' => now()->toDateString()
        // ]);

        $challenge = Challenge::create([
            'user_id' => auth()->id(),
            'title' => $request->title,
            'target' => $request->target,
            'reward' => $request->reward,
            // 'days' => array_fill(0,30,false),
            'group_id' => $request->group_id ?? null,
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

        return redirect()->back();
    }

    // public function toggle(Request $request)
    // {
    //     $challenge = Challenge::where('id', $request->challenge_id)
    //         ->where('user_id', auth()->id())
    //         ->firstOrFail();

    //     $days = $challenge->days;

    //     $index = $request->day;

    //     // hitung hari keberapa sejak start
    //     $start = \Carbon\Carbon::parse($challenge->start_date)->startOfDay();
    //     $today = now();
    //     $todayIndex = $start->diffInDays($today);


    //     if ($index > $todayIndex) {
    //         return response()->json([
    //             'message' => 'Tidak bisa checklist hari esok'
    //         ], 403);
    //     }

    //     if ($index >= $challenge->target) {
    //         return response()->json([
    //             'message' => 'Hari tidak valid'
    //         ], 403);
    //     }
    //     // toggle
    //     $days[$index] = !$days[$index];

    //     $challenge->update([
    //         'days' => $days
    //     ]);

    //     Activity::create([
    //         'user_id' => auth()->id(),
    //         'type' => 'challenge_checkin',
    //         'message' => auth()->user()->name .
    //             " menyelesaikan hari ke-" . ($index+1) .
    //             " challenge " . $challenge->title
    //     ]);

    //     return back();
    // }

    public function toggle(Request $request)
    {

        $progress = ChallengeUserProgress::where('challenge_id',$request->challenge_id)
            ->where('user_id',auth()->id())
            ->firstOrFail();

        $days = $progress->days ?? [];

        $dayIndex = $request->day;

        $days[$dayIndex] = !($days[$dayIndex] ?? false);

        $progress->update([
            'days' => $days
        ]);

        return back();
    }

}