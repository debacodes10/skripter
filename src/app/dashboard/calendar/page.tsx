export const dynamic = "force-dynamic";
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar as CalendarIcon, ArrowRight } from "lucide-react"
import Link from "next/link"

export default async function CalendarPage() {
    const session = await auth()
    if (!session?.user?.id) return null

    // Fetch upcoming week's calendar
    const today = new Date()
    const nextWeek = new Date(today)
    nextWeek.setDate(nextWeek.getDate() + 7)

    const calendarItems = await prisma.contentCalendar.findMany({
        where: {
            userId: session.user.id,
            scheduledFor: {
                gte: today,
                lte: nextWeek
            }
        },
        orderBy: { scheduledFor: 'asc' }
    })

    // Dummy dates to show calendar logic
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Content Calendar</h1>
                <p className="text-muted-foreground">Plan and schedule your upcoming content.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-7 border rounded-lg bg-card text-card-foreground shadow-sm overflow-hidden">
                {days.map((day, i) => (
                    <div key={day} className="border-r last:border-r-0 min-h-[300px]">
                        <div className="bg-zinc-100 dark:bg-zinc-900 px-3 py-2 text-sm font-medium border-b flex justify-between items-center">
                            <span>{day}</span>
                            <span className="text-muted-foreground text-xs">{today.getDate() + i}</span>
                        </div>
                        <div className="p-2 space-y-2">
                            {i === 2 ? (
                                <Link href="/dashboard/scripts">
                                    <div className="bg-blue-100 dark:bg-blue-900 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200 text-xs p-2 rounded cursor-pointer hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors">
                                        <span className="font-semibold block mb-1">YouTube</span>
                                        Stop using Next.js wrongly
                                    </div>
                                </Link>
                            ) : i === 4 ? (
                                <Link href="/dashboard/scripts">
                                    <div className="bg-zinc-100 dark:bg-zinc-800 border dark:border-zinc-700 text-xs p-2 rounded cursor-pointer hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
                                        <span className="font-semibold block mb-1">Twitter</span>
                                        Thread on CSS Modules
                                    </div>
                                </Link>
                            ) : (
                                <div className="border border-dashed dark:border-zinc-800 rounded h-16 flex items-center justify-center text-muted-foreground opacity-50 hover:opacity-100 transition-opacity cursor-pointer text-xs group">
                                    <span className="group-hover:hidden">Empty</span>
                                    <span className="hidden group-hover:flex items-center gap-1"><CalendarIcon size={12} /> Schedule</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Need more ideas for this week?</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">Let our AI analyze your audience and suggest 3 new topics tailored to your persona.</p>
                    <Link href="/dashboard/scripts/new">
                        <button className="flex items-center space-x-2 text-sm font-medium text-primary hover:underline">
                            <span>Generate Ideas</span>
                            <ArrowRight size={16} />
                        </button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    )
}
