import { usePage } from "@inertiajs/react"
import AppLayout from "@/Layouts/AppLayout"
import { FiZap, FiUsers, FiCheckCircle, FiActivity } from "react-icons/fi"

export default function Feed() {

    const { activities } = usePage().props

    const getIcon = (type) => {

        if (type === "challenge_checkin") {
            return <FiZap className="text-orange-500" size={18}/>
        }

        if (type === "group_join") {
            return <FiUsers className="text-blue-500" size={18}/>
        }

        if (type === "challenge_create") {
            return <FiCheckCircle className="text-green-500" size={18}/>
        }

        return "🔥"
    }

    const timeAgo = (date) => {

        const seconds = Math.floor((new Date() - new Date(date)) / 1000)

        const intervals = {
            tahun: 31536000,
            bulan: 2592000,
            hari: 86400,
            jam: 3600,
            menit: 60
        }

        for (let key in intervals) {
            const interval = Math.floor(seconds / intervals[key])
            if (interval >= 1) {
                return `${interval} ${key} lalu`
            }
        }

        return "baru saja"
    }

    return (

        <AppLayout>

            <div className="max-w-2xl mx-auto p-4">
                {/* Title */}

                <h1 className="flex items-center gap-2 text-2xl font-bold mb-6">
                    <FiActivity className="text-green-500" size={20}/>
                    Activity Feed
                </h1>
                
                <div className="absolute space-y-2 left-5 top-0 bottom-0 w-[2px] bg-gray-200"></div>

                {activities.map(activity => (

                    <div
                        key={activity.id}
                        className="bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition animate-fadeIn"
                    >

                        <div className="flex gap-3">

                            {/* Avatar */}

                            <div className="relative z-10 w-10 h-10 text-black rounded-full bg-green-100 flex items-center justify-center">
                                {activity.user?.name?.charAt(0)?.toUpperCase()}
                            </div>

                            {/* Content */}

                            <div className="flex-1">

                                <div className="flex items-center gap-2">

                                    {getIcon(activity.type)}

                                    <span className="font-semibold text-black">
                                        {activity.user.name}
                                    </span>

                                </div>

                                <p className="text-gray-700 text-sm mt-1">
                                    {activity.message}
                                </p>

                                <p className="text-xs text-gray-400 mt-2">
                                    {timeAgo(activity.created_at)}
                                </p>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </AppLayout>
    )
}