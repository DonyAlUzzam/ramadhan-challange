import { useState } from "react"
import { FiX } from "react-icons/fi"
import { router } from "@inertiajs/react"

export default function ChallengeModal({ isOpen, onClose, onSave, onToggleDay }) {
    const [title, setTitle] = useState("")
    const [target, setTarget] = useState("")
    const [reward, setReward] = useState("")

    if (!isOpen) return null

    const handleSubmit = (e) => {
        console.log("Submitting challenge:", { title, target, reward })
        e.preventDefault()

        router.post("/challenge", {
            title,
            target,
            reward
        })

        setTitle("")
        setTarget("")
        setReward("")
        onClose()
    }

    return (
        <div className="fixed inset-0 bg-black/40 flex items-end justify-center z-50">
            <div className="bg-white w-full rounded-t-3xl p-6 animate-slideUp">
                
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold">Tambah Challenge</h2>
                    <button onClick={onClose}>
                        <FiX size={22} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="text-sm font-medium">Judul</label>
                        <input
                            type="text"
                            className="w-full border rounded-xl p-3 mt-1 text-black"
                            placeholder="Contoh: Tahajud 10 hari"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Target (hari)</label>
                        <input
                            type="number"
                            className="w-full border rounded-xl p-3 mt-1 text-black"
                            placeholder="10"
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Reward</label>
                        <input
                            type="text"
                            className="w-full border rounded-xl p-3 mt-1 text-black"
                            placeholder="Traktir kopi"
                            value={reward}
                            onChange={(e) => setReward(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold"
                    >
                        Simpan Challenge
                    </button>

                </form>
            </div>
        </div>
    )
}