import AppLayout from "@/Layouts/AppLayout"
import { usePage } from "@inertiajs/react"

export default function Leaderboard() {

    const { users } = usePage().props

    return (
        <AppLayout>
            <div className="p-4 space-y-6">

                <h1 className="text-xl font-bold">
                    🏆 Leaderboard User
                </h1>

                <div className="space-y-3">

                    {users.map((user, index) => {

                        const rank = index + 1

                        let medal = ""

                        if (rank === 1) medal = "🥇"
                        else if (rank === 2) medal = "🥈"
                        else if (rank === 3) medal = "🥉"

                        return (
                            <div
                                key={user.id}
                                className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border"
                            >

                                <div className="flex items-center gap-3">

                                    <span className="text-xl">
                                        {medal || `#${rank}`}
                                    </span>

                                    <span className="font-semibold text-black">
                                        {user.name}
                                    </span>

                                </div>

                                <div className="font-bold text-green-600">
                                    {user.score}
                                </div>

                            </div>
                        )
                    })}

                </div>

            </div>
        </AppLayout>
    )
}