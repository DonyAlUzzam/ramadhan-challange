<?php

namespace App\Http\Controllers;

use App\Models\Group;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GroupController extends Controller
{
    public function index()
    {
        $groups = auth()->user()
            ->groups()
            ->with('users.challenges', 'challenges')
            ->get()
            ->map(function ($group) {

                $group->users = $group->users->map(function ($user) {

                    $score = 0;

                    foreach ($user->challenges as $challenge) {
                        $score += collect($challenge->days)->filter()->count();
                    }

                    return [
                        'id' => $user->id,
                        'name' => $user->name,
                        'score' => $score
                    ];
                })->sortByDesc('score')->values();

                return $group;
            });

        return Inertia::render('Groups/Index', [
            'groups' => $groups
        ]);
    }

    public function store(Request $request)
    {
        $group = Group::create([
            'name' => $request->name,
            'invite_code' => strtoupper(Str::random(6)),
            'owner_id' => auth()->id()
        ]);

        $group->users()->attach(auth()->id());

        return back();
    }

    public function join(Request $request)
    {
        $group = Group::where('invite_code', $request->code)->firstOrFail();

        $group->users()->syncWithoutDetaching(auth()->id());

        return back();
    }

    public function destroy(Group $group)
    {
        if ($group->owner_id !== auth()->id()) {
            abort(403, 'Tidak punya akses');
        }

        $group->delete();

        return redirect()->back()->with('success','Group berhasil dihapus');
    }
}