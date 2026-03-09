import Leaderboard from "@/Components/Leaderboard"
import { usePage } from "@inertiajs/react"
import AppLayout from "@/Layouts/AppLayout"

export default function GroupShow(){

    const { leaderboard } = usePage().props

    return(
        <AppLayout>

            <div className="space-y-6">

                <Leaderboard leaderboard={leaderboard} />

            </div>

        </AppLayout>
    

    )
}