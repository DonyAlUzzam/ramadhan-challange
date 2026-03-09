import AppLayout from "@/Layouts/AppLayout"
import { usePage, Link } from "@inertiajs/react"

export default function Dashboard() {

    const { totalChallenges, totalCompletedDays, streak, leaderboard = [] } = usePage().props
   
    return (
        <AppLayout>

            <div className="p-4 space-y-6">

                <h1 className="text-2xl font-bold">
                    Dashboard
                </h1>

                {/* Today Progress */}

               <div className="grid grid-cols-3 gap-3">

                    {/* Total Challenges */}

                    <div className="bg-white border rounded-xl shadow-sm p-4 text-center">

                        <p className="text-xs text-gray-500">
                            Challenges
                        </p>

                        <p className="text-xl font-bold text-black">
                            {totalChallenges}
                        </p>

                    </div>


                    {/* Streak */}

                    <div className="bg-white border rounded-xl shadow-sm p-4 text-center">

                        <p className="text-xs text-gray-500">
                            Streak
                        </p>

                        <p className="text-xl font-bold text-orange-500">
                            🔥 {streak}
                        </p>

                    </div>


                    {/* Total Completed Days */}

                    <div className="bg-white border rounded-xl shadow-sm p-4 text-center">

                        <p className="text-xs text-gray-500">
                            Completed
                        </p>

                        <p className="text-xl font-bold text-green-600">
                            {totalCompletedDays}
                        </p>

                    </div>

                </div>


                {/* Leaderboard Preview */}

                <div className="bg-white rounded-2xl shadow-sm border p-4 space-y-3">

                    <div className="flex justify-between items-center">

                        <h2 className="font-semibold text-black">
                            🏆 Leaderboard
                        </h2>

                        <Link
                            href="/leaderboard"
                            className="text-sm text-blue-600"
                        >
                            View all
                        </Link>

                    </div>

                    {leaderboard.slice(0,3).map((user,index)=>{

                        const medals = ["🥇","🥈","🥉"]

                        return(

                            <div
                                key={user.id}
                                className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg"
                            >

                                <span className="text-sm text-black">

                                    {medals[index]} {user.name}

                                </span>

                                <span className="text-sm font-bold text-green-600">

                                    🔥 {user.score}

                                </span>

                            </div>

                        )

                    })}

                </div>


                {/* Quick Actions */}

                <div className="bg-white rounded-2xl shadow-sm border p-4 space-y-3">

                    <h2 className="font-semibold text-black">
                        ⚡ Quick Actions
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">

                        <Link
                            href="/challenges"
                            className="bg-green-600 text-white text-center py-2 rounded-lg text-sm"
                        >
                            + New Challenge
                        </Link>

                        <Link
                            href="/groups"
                            className="bg-blue-600 text-white text-center py-2 rounded-lg text-sm"
                        >
                            👥 Groups
                        </Link>

                        <Link
                            href="/leaderboard"
                            className="bg-purple-600 text-white text-center py-2 rounded-lg text-sm"
                        >
                            🏆 Leaderboard
                        </Link>

                    </div>

                </div>

            </div>

        </AppLayout>
    )
}