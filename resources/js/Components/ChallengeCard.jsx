import { usePage, router } from '@inertiajs/react'

export default function ChallengeCard({
    challenge,
    todayIndex,
    onToggleDay,
}) {
    console.log("Rendering ChallengeCard with:", { challenge, todayIndex })
    let days = challenge.days

    if (typeof days === "string") {
        try {
            days = JSON.parse(days)
        } catch {
            days = []
        }
    }

    if (!Array.isArray(days)) {
        days = []
    }

    // const progress = challenge.days.filter(Boolean).length
     const progress = days.filter(Boolean).length

    const percentage =
        Math.min((progress / challenge.target) * 100, 100) || 0

    const isCompleted = progress >= challenge.target

    const getStreak = (days) => {
        let streak = 0

        for (let i = 0; i < days.length; i++) {
            if (days[i]) {
                streak++
            } else {
                break
            }
        }

        return streak
    }

    const streak = getStreak(challenge.days)

    return (
        <div className="bg-white shadow-sm rounded-2xl p-4 border space-y-4">

            {/* Header */}
            <div>
                {challenge.group && (
                    <p className="text-xs text-blue-600 font-medium">
                        Squad : {challenge.group.name}
                    </p>
                )}
                <h3 className="font-semibold text-lg text-black">
                    {challenge.title}
                </h3>
                <p className="text-sm text-gray-600">
                    {progress} / {challenge.target} hari
                </p>
            </div>
            <div className="flex items-center gap-1 text-orange-500 font-bold">
                {streak > 0 && (
                    <>
                        <span className={streak >= 3 ? "fire" : ""}>🔥</span>
                        <span>{streak}</span>
                    </>
                )}
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                    className={`h-3 rounded-full transition-all duration-300 ${
                        isCompleted ? "bg-green-600" : "bg-blue-500"
                    }`}
                    style={{ width: `${percentage}%` }}
                />
            </div>

            {/* Mini Calendar */}
            <div className="grid grid-cols-7 gap-2">
                {days.map((done, index) => {

                    const isFuture = index > todayIndex
                    const isToday = index === todayIndex
                    const isOverTarget = index >= challenge.target
                    console.log("isFuture:", isFuture, "isToday:", isToday)

                    return (
                        <button
                            key={index}
                            onClick={() => onToggleDay(index)}
                            disabled={isOverTarget}
                            className={`h-8 rounded-lg text-xs font-medium transition border
                                ${
                                    done
                                        ? "bg-green-600 text-white border-blue-600"
                                        : isFuture
                                        ? "bg-gray-100 text-gray-400 border-gray-200"
                                        : isToday
                                        ? "bg-blue-100 text-blue-600 border-blue-400"
                                        : "bg-gray-200 text-gray-600 border-gray-200"
                                }
                            `}
                        >
                            {index + 1}
                        </button>
                    )
                })}
            </div>

            {/* Reward */}
            {challenge.reward && (
                <p className="text-sm text-green-600">
                    🎁 Reward: {challenge.reward}
                </p>
            )}

        </div>
    )
}