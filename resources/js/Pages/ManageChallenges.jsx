import AppLayout from "@/Layouts/AppLayout"
import DaySection from "@/Components/DaySection"

export default function ManageChallenges() {

    const days = Array.from({ length: 30 }, (_, i) => i + 1)

    return (
        <AppLayout>
            <div className="space-y-6">

                <div>
                    <h1 className="text-2xl font-bold">
                        🛠 Manage Challenges
                    </h1>
                    <p className="text-slate-400 text-sm">
                        Tap a slot to create or edit a challenge
                    </p>
                </div>

                {/* Mobile: 1 column, Desktop: 2-3 columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {days.map(day => (
                        <DaySection key={day} day={day} />
                    ))}
                </div>

            </div>
        </AppLayout>
    )
}