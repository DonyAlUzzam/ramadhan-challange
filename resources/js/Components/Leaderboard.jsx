export default function Leaderboard({ leaderboard }) {

    const getRankEmoji = (index) => {

        if (index === 0) return "🥇"
        if (index === 1) return "🥈"
        if (index === 2) return "🥉"

        return index + 1
    }

    const maxScore = Math.max(...leaderboard.map(u => u.score), 1)

    return (

        <div className="bg-white rounded-2xl shadow-sm border p-4">

            <h2 className="text-lg font-bold mb-4 text-black">
                🏆 Leaderboard Squad
            </h2>

            <div className="space-y-3">

                {leaderboard.map((user,index)=>{

                    const percent = (user.score / maxScore) * 100

                    return(

                        <div
                            key={user.id}
                            className="flex items-center gap-3"
                        >

                            {/* Rank */}

                            <div className="w-6 text-center font-bold">
                                {getRankEmoji(index)}
                            </div>

                            {/* Avatar */}

                            <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center font-semibold text-green-700">
                                {user.name.charAt(0)}
                            </div>

                            {/* Name + bar */}

                            <div className="flex-1">

                                <div className="flex justify-between text-sm">

                                    <span className="font-semibold text-black">
                                        {user.name}
                                    </span>

                                    <span className="text-gray-500">
                                        🔥 {user.score}
                                    </span>

                                </div>

                                <div className="w-full bg-gray-200 h-2 rounded-full mt-1">

                                    <div
                                        className="bg-green-500 h-2 rounded-full transition-all"
                                        style={{width:`${percent}%`}}
                                    />

                                </div>

                            </div>

                        </div>

                    )

                })}

            </div>

        </div>

    )
}