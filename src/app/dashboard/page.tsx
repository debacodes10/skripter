export const dynamic = "force-dynamic";
import { auth } from "@/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { prisma } from "@/lib/prisma"

export default async function DashboardPage() {
    const session = await auth()

    const stats = await prisma.$transaction([
        prisma.socialProfile.count({ where: { userId: session?.user?.id } }),
        prisma.script.count({ where: { userId: session?.user?.id } }),
        prisma.contentCalendar.count({ where: { userId: session?.user?.id } })
    ])

    const [profilesCount, scriptsCount, calendarCount] = stats

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, {session?.user?.name || "Creator"}. Here's an overview of your account.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Connected Profiles</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{profilesCount}</div>
                        <p className="text-xs text-muted-foreground">Platforms analyzed</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Scripts Generated</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{scriptsCount}</div>
                        <p className="text-xs text-muted-foreground">Total drafts and ideas</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Scheduled Posts</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{calendarCount}</div>
                        <p className="text-xs text-muted-foreground">Upcoming in next 7 days</p>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity/Quick Actions could go here */}
        </div>
    )
}
