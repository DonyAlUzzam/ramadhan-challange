import { usePage, router } from "@inertiajs/react"
import { useState } from "react"
import AppLayout from "@/Layouts/AppLayout"
import Swal from "sweetalert2"
import { Link } from "@inertiajs/react"

export default function Groups() {

    const { groups, auth } = usePage().props

    const [name, setName] = useState("")
    const [code, setCode] = useState("")
    const [title, setTitle] = useState("")
    const [target, setTarget] = useState("")
    const [reward, setReward] = useState("")

    const createGroup = () => {
        router.post("/groups/create", { name })
    }

    const joinGroup = () => {
        router.post("/groups/join", { code })
    }

    const createGroupChallenge = (groupId) => {
        console.log("Creating challenge for group:", { groupId, title, target })

        if (!title || !target) {
            Swal.fire({
                icon: "warning",
                title: "Isi dulu",
                text: "Title dan target harus diisi"
            })
            return
        }

        router.post(`/groups/${groupId}/challenge`,{
            title,
            target,
            reward
        },{
            preserveScroll:true,
            onSuccess:()=>{
                setTitle("")
                setTarget("")
            }
        })

    }

    const deleteGroup = (id) => {
        Swal.fire({
            title: "Hapus Group?",
            text: "Group akan dihapus permanen",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Ya, Hapus",
        }).then((result) => {

            if (result.isConfirmed) {

                router.delete(`/groups/${id}`,{
                    preserveScroll:true
                })

            }

        })
    }

    return (
        <AppLayout>

            <div className="p-4 space-y-6">

                <h1 className="text-xl font-bold">
                    👥 Friend Squads
                </h1>

                {/* Create group */}

                <div className="space-y-2">
                    <input
                        type="text"
                        placeholder="Nama Group"
                        className="w-full border p-3 rounded-xl text-black"
                        value={name}
                        onChange={(e)=>setName(e.target.value)}
                    />

                    <button
                        onClick={createGroup}
                        className="bg-green-600 text-white w-full p-3 rounded-xl"
                    >
                        Create Group
                    </button>
                </div>

                {/* Join group */}

                <div className="space-y-2">
                    <input
                        type="text"
                        placeholder="Invite Code"
                        className="w-full border p-3 rounded-xl text-black"
                        value={code}
                        onChange={(e)=>setCode(e.target.value)}
                    />

                    <button
                        onClick={joinGroup}
                        className="bg-blue-600 text-white w-full p-3 rounded-xl"
                    >
                        Join Group
                    </button>
                </div>

                {/* List group */}

                <div className="space-y-4">

                    {groups.map(group => (

                        <div
                            key={group.id}
                            className="bg-white border rounded-2xl p-4 shadow-sm space-y-3"
                        >

                            {/* Header */}
                            <div className="space-y-3">

                                <div>
                                    <h3 className="font-semibold text-black text-lg">
                                        {group.name}
                                    </h3>

                                    <p
                                        onClick={()=>{
                                            navigator.clipboard.writeText(group.invite_code)
                                            Swal.fire("Copied!", "Invite code copied", "success")
                                        }}
                                        className="text-sm text-gray-500 cursor-pointer"
                                    >
                                        Invite Code: {group.invite_code} 📋
                                    </p>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex flex-col sm:flex-row gap-2">

                                    <Link
                                        href={`/groups/${group.id}`}
                                        className="bg-blue-600 text-white text-center px-3 py-2 rounded-lg text-sm w-full sm:w-auto"
                                    >
                                        🏆 Leaderboard
                                    </Link>

                                    {group.owner_id === auth.user.id && (
                                        <button
                                            onClick={() => deleteGroup(group.id)}
                                            className="bg-red-500 text-white px-3 py-2 rounded-lg text-sm w-full sm:w-auto"
                                        >
                                            Delete Group
                                        </button>
                                    )}

                                </div>

                            </div>


                            <div className="border-t pt-3 space-y-3">

                                <p className="text-xs text-gray-400 uppercase tracking-wide">
                                    Group Challenges
                                </p>

                                {/* Leader Create Challenge */}
                                {group.owner_id === auth.user.id && (

                                    <div className="flex flex-col sm:flex-row gap-2">

                                        <input
                                            type="text"
                                            placeholder="Challenge"
                                            className="border rounded-lg px-2 py-1 text-sm flex-1 text-black"
                                            value={title}
                                            onChange={(e)=>setTitle(e.target.value)}
                                        />

                                        <input
                                            type="number"
                                            placeholder="Target"
                                            className="border rounded-lg px-2 py-2 sm:py-1 w-full sm:w-20 text-sm text-black"
                                            value={target}
                                            onChange={(e)=>setTarget(e.target.value)}
                                        />

                                        <input
                                            type="text"
                                            className="w-full border rounded-xl p-3 mt-1 text-black"
                                            placeholder="Reward (optional)"
                                            value={reward}
                                            onChange={(e) => setReward(e.target.value)}
                                        />

                                        <button
                                            onClick={()=>createGroupChallenge(group.id)}
                                           className="bg-green-600 text-white px-3 py-2 sm:py-1 rounded-lg text-sm w-full sm:w-auto"
                                        >
                                            Add
                                        </button>

                                    </div>

                                )}

                                {/* List Challenges */}
                                {group.challenges && group.challenges.map(challenge => (

                                    <div
                                        key={challenge.id}
                                        className="flex justify-between text-sm bg-gray-50 p-2 rounded-lg"
                                    >

                                        <span className="text-black">
                                            {challenge.title}
                                        </span>

                                        <span className="text-gray-500">
                                            {challenge.target} hari
                                        </span>

                                    </div>

                                ))}

                            </div>
                            {/* Leaderboard */}
                            {/* <div className="border-t pt-3 space-y-2">

                                <p className="text-xs text-gray-400 uppercase tracking-wide">
                                    Leaderboard
                                </p>

                                {group.users.map((user,index)=>{

                                    let score = 0

                                    user.challenges.forEach(c=>{

                                        let days = c.days

                                        if(typeof days === "string"){
                                            days = JSON.parse(days)
                                        }

                                        if(Array.isArray(days)){
                                            score += days.filter(Boolean).length
                                        }

                                    })

                                    return(
                                        <div
                                            key={user.id}
                                            className="flex justify-between items-center text-sm bg-gray-50 px-2 py-1 rounded"
                                        >   

                                            <span className="text-black">
                                                {index+1}. {user.name}
                                            </span>

                                            <span className="font-bold text-green-600">
                                                {score} 🔥
                                            </span>

                                        </div>
                                    )
                                })}

                            </div> */}

                        </div>

                    ))}

                </div>

            </div>

        </AppLayout>
    )
}