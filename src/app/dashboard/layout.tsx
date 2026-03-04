import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { logOut } from "@/app/actions/auth"
import { LayoutDashboard, Users, PenTool, Calendar, Settings, LogOut } from "lucide-react"

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()

    if (!session) {
        redirect("/login")
    }

    return (
        <div className="flex min-h-screen flex-col md:flex-row bg-zinc-50 dark:bg-zinc-950">
            <aside className="w-full md:w-64 border-r bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hidden md:block">
                <div className="h-full flex flex-col py-6">
                    <div className="px-6 mb-8 flex items-center space-x-2">
                        <div className="size-8 rounded bg-primary text-primary-foreground flex items-center justify-center font-bold">
                            C
                        </div>
                        <span className="text-xl font-semibold">Creator SaaS</span>
                    </div>

                    <nav className="flex-1 px-4 space-y-2">
                        <Link href="/dashboard" className="flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 transition-colors">
                            <LayoutDashboard size={18} />
                            <span>Dashboard</span>
                        </Link>
                        <Link href="/dashboard/profile" className="flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                            <Users size={18} />
                            <span>Social Profiles</span>
                        </Link>
                        <Link href="/dashboard/scripts" className="flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                            <PenTool size={18} />
                            <span>Scrpit Gen</span>
                        </Link>
                        <Link href="/dashboard/calendar" className="flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
                            <Calendar size={18} />
                            <span>Calendar</span>
                        </Link>
                    </nav>

                    <div className="p-4 mt-auto border-t border-zinc-200 dark:border-zinc-800">
                        <div className="flex items-center justify-between">
                            <div className="text-sm font-medium truncate">{session?.user?.name || session?.user?.email}</div>
                        </div>
                        <form action={logOut} className="mt-4">
                            <button type="submit" className="flex items-center space-x-2 text-sm text-zinc-500 hover:text-red-500 transition-colors">
                                <LogOut size={16} />
                                <span>Log out</span>
                            </button>
                        </form>
                    </div>
                </div>
            </aside>

            {/* Mobile Nav would go here */}

            <main className="flex-1 p-6 md:p-8">
                {children}
            </main>
        </div>
    )
}
