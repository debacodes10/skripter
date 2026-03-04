export const dynamic = "force-dynamic";
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle } from "lucide-react"

export default async function ScriptsPage() {
    const session = await auth()
    if (!session?.user?.id) return null

    const scripts = await prisma.script.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: "desc" }
    })

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Scripts</h1>
                    <p className="text-muted-foreground">View and manage your generated content.</p>
                </div>
                <Link href="/dashboard/scripts/new">
                    <Button className="flex items-center space-x-2">
                        <PlusCircle size={16} />
                        <span>New Script</span>
                    </Button>
                </Link>
            </div>

            {scripts.length === 0 ? (
                <Card className="border-dashed">
                    <CardContent className="flex flex-col items-center justify-center h-64 text-center space-y-4">
                        <p className="text-muted-foreground">You haven't generated any scripts yet.</p>
                        <Link href="/dashboard/scripts/new">
                            <Button variant="outline">Generate your first script</Button>
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {scripts.map((script: { id: string; title: string | null; platform: string; content: string; hook: string | null; createdAt: Date }) => (
                        <Link key={script.id} href={`/dashboard/scripts/${script.id}`}>
                            <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
                                <CardHeader>
                                    <CardTitle className="text-lg line-clamp-1">{script.title || "Untitled Draft"}</CardTitle>
                                    <CardDescription className="capitalize flex justify-between">
                                        <span>{script.platform}</span>
                                        <span className="text-xs">{new Date(script.createdAt).toLocaleDateString()}</span>
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-zinc-600 line-clamp-3">
                                        {script.hook || script.content}
                                    </p>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}
