import SlotCard from "./SlotCard"
import { useState } from "react"

export default function DaySection({ day }) {

    const [slots, setSlots] = useState({
        ibadah: null,
        self: null,
        social: null
    })

    const completedCount = Object.values(slots).filter(Boolean).length

    return (
        <div className="bg-slate-800 rounded-2xl p-5 space-y-4 shadow-md">

            <div className="flex justify-between items-center">
                <h2 className="font-semibold text-lg">
                    Day {day}
                </h2>

                <span className="text-xs text-slate-400">
                    {completedCount}/3
                </span>
            </div>

            <div className="space-y-3">
                <SlotCard
                    type="ibadah"
                    value={slots.ibadah}
                    onSave={(data) =>
                        setSlots({ ...slots, ibadah: data })
                    }
                />

                <SlotCard
                    type="self"
                    value={slots.self}
                    onSave={(data) =>
                        setSlots({ ...slots, self: data })
                    }
                />

                <SlotCard
                    type="social"
                    value={slots.social}
                    onSave={(data) =>
                        setSlots({ ...slots, social: data })
                    }
                />
            </div>

        </div>
    )
}