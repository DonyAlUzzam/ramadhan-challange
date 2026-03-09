import { Link, usePage } from "@inertiajs/react"
import { FiHome, FiBarChart2, FiSettings, FiUsers } from "react-icons/fi"
import { router } from '@inertiajs/react'

export default function AppLayout({ children }) {

    const { url } = usePage()

    const navItems = [
        { name: "Dashboard", href: "/dashboard", icon: <FiHome size={20} /> },
        { name: "Manage", href: "/manage", icon: <FiSettings size={20} /> },
        {
            name: "Leaderboard",
            href: "/leaderboard",
            icon: <FiBarChart2 size={20} />,
        },
        {
            name: "Squads",
            href: "/groups",
            icon: <FiUsers size={20} />,
        }
    ]

    const logout = () => {
        router.post('/logout')
    }

    return (
        <div className="min-h-screen bg-slate-900 text-white flex flex-col md:flex-row">

            {/* Desktop Sidebar */}
            <aside className="hidden md:flex md:flex-col w-64 bg-slate-800 p-6 space-y-6">
                <h1 className="text-xl font-bold text-emerald-400">
                    🌙 Ramadhan Level Up
                </h1>
                <button
    onClick={logout}
    className="px-3 py-2 text-sm bg-red-500 text-white rounded-lg"
>
    Logout
</button>

                <nav className="space-y-3">
                    {navItems.map(item => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 p-2 rounded-xl transition
                            ${url.startsWith(item.href)
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "hover:bg-slate-700"}
                            `}
                        >
                            {item.icon}
                            {item.name}
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-5 md:p-10 pb-20 md:pb-10">
                {children}
            </main>

            {/* Mobile Bottom Nav */}
            <nav className="fixed bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 flex justify-around items-center py-3 md:hidden">
                {navItems.map(item => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex flex-col items-center text-xs transition
                        ${url.startsWith(item.href)
                            ? "text-emerald-400"
                            : "text-slate-400"}
                        `}
                    >
                        {item.icon}
                        {item.name}
                    </Link>
                ))}
            </nav>

        </div>
    )
}