import { useState } from "react"
import ChallengeModal from "./ChallengeModal"

export default function SlotCard({ type, value, onSave }) {

    const [open, setOpen] = useState(false)

    const labelMap = {
        ibadah: "🕌 Ibadah",
        self: "🧠 Self",
        social: "🤝 Social"
    }

    return (
        <>
            <div
                onClick={() => setOpen(true)}
                className={`p-4 rounded-xl transition cursor-pointer active:scale-95
                ${value
                    ? "bg-emerald-500/20 border border-emerald-400"
                    : "bg-slate-700 hover:bg-slate-600"}
                `}
            >
                {value ? (
                    <div>
                        <p className="font-semibold text-sm">
                            {value.title}
                        </p>
                        <p className="text-xs text-slate-400">
                            {value.points} pts
                        </p>
                    </div>
                ) : (
                    <p className="text-sm text-slate-400">
                        + Add {labelMap[type]} Challenge
                    </p>
                )}
            </div>

            {open && (
                <ChallengeModal
                    type={type}
                    defaultValue={value}
                    onClose={() => setOpen(false)}
                    onSave={(data) => {
                        onSave(data)
                        setOpen(false)
                    }}
                />
            )}
        </>
    )
}