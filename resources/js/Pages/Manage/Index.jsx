import { useState } from "react"
import { usePage, router } from '@inertiajs/react'
import AppLayout from "@/Layouts/AppLayout"
import ChallengeCard from "@/Components/ChallengeCard"
import ChallengeModal from "@/Components/ChallengeModal"
import Swal from "sweetalert2"

export default function Manage() {
    // const [challenges, setChallenges] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const MAX_CHALLENGE = 3

    const { challenges } = usePage().props

    const handleSave = (e) => {
        e.preventDefault()

        router.post('/challenges', {
            title,
            target,
            reward
        },{
            onSuccess: () => {
                setTitle('')
                setTarget('')
                setReward('')
                closeModal()
            }
        })
    }

    // const incrementProgress = (index) => {
    //     setChallenges((prev) =>
    //         prev.map((item, i) =>
    //             i === index && item.progress < item.target
    //                 ? { ...item, progress: item.progress + 1 }
    //                 : item
    //         )
    //     )
    // }

    const handleDayClick = (target, index, todayIndex) => {
    console.log(`handleDayClick called with target: ${target}, index: ${index}, todayIndex: ${todayIndex}`)
        const isFuture = index > todayIndex

        if (isFuture) {
            Swal.fire({
                icon: "info",
                title: "Belum Bisa",
                text: "Tidak bisa checklist hari besok.",
            })
            return
        }

        toggleDay(target, index)
    }

    const toggleDay = (challengeId, dayIndex) => {

        router.post('/challenge/toggle',{
            challenge_id: challengeId,
            day: dayIndex
        },{
            preserveScroll:true
        })

    }


    return (
        <AppLayout>
            <div className="p-4 space-y-4">

                <div className="flex justify-between items-center">
                    <h1 className="text-xl font-bold">Manage Challenge</h1>
                    <button
                        onClick={() => {
                            if (challenges.length < MAX_CHALLENGE) {
                                setIsModalOpen(true)
                            }
                        }}
                        disabled={challenges.length >= MAX_CHALLENGE}
                        className={`px-4 py-2 rounded-xl text-white ${
                            challenges.length >= MAX_CHALLENGE
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-green-600"
                        }`}
                    >
                        + Add ({challenges.length}/{MAX_CHALLENGE})
                    </button>
                </div>

                {challenges.length === 0 && (
                    <p className="text-gray-500 text-sm">
                        Belum ada challenge.
                    </p>
                )}
                {challenges.length >= MAX_CHALLENGE && (
                    <p className="text-sm text-red-500">
                        Maksimal 3 challenge dalam 1 Ramadan.
                    </p>
                )}

                <div className="space-y-4">
                    {challenges.map((challenge, index) => {

                        const start = new Date(challenge.start_date)
                        const today = new Date()

                        // Normalize ke midnight
                        start.setHours(0, 0, 0, 0)
                        today.setHours(0, 0, 0, 0)

                        const diffTime = today.getTime() - start.getTime()
                        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
                        console.log(`Challenge "${challenge.title}" started on ${start.toDateString()}, today is ${today.toDateString()}, diffDays: ${diffDays}`)
                        return (
                            <ChallengeCard
                                key={index}
                                challenge={challenge}
                                todayIndex={diffDays}
                                onToggleDay={(dayIndex) => handleDayClick(challenge.id, dayIndex, diffDays)}
                            />
                        )
                    })}
                </div>
                

                <ChallengeModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSave}
                />

            </div>
        </AppLayout>
    )
}