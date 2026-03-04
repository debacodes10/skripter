import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Save, Copy } from "lucide-react"
import Link from "next/link"

export default async function ScriptEditorPage({ params }: { params: Promise<{ id: string }> }) {
    const session = await auth()
    if (!session?.user?.id) return null

    const resolvedParams = await params
    const script = await prisma.script.findUnique({
        where: { id: resolvedParams.id, userId: session.user.id }
    })

    if (!script) notFound()

    return (
        <div className="space-y-6 max-w-5xl mx-auto h-[full]">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <Link href="/dashboard/scripts" className="text-muted-foreground hover:text-foreground transition-colors">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">{script.title || "Untitled"}</h1>
                        <p className="text-sm text-muted-foreground capitalize">{script.platform} Content</p>
                    </div>
                </div>
                <div className="flex space-x-2">
                    <Button variant="outline" className="flex items-center space-x-2">
                        <Copy size={16} />
                        <span>Copy Full</span>
                    </Button>
                    <Button className="flex items-center space-x-2">
                        <Save size={16} />
                        <span>Save Draft</span>
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2 space-y-6">
                    <Card className="h-full min-h-[500px] flex flex-col">
                        <CardHeader>
                            <CardTitle>Main Content</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1 flex flex-col">
                            <Textarea
                                defaultValue={script.content}
                                className="flex-1 min-h-[400px] font-mono text-sm leading-relaxed border-0 bg-zinc-50 dark:bg-zinc-900/50 resize-none shadow-inner p-4 focus-visible:ring-0 rounded-none"
                            />
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6 h-full flex flex-col">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm">The Hook</CardTitle>
                            <CardDescription>First 3 seconds are crucial</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Textarea defaultValue={script.hook || ""} className="font-mono text-sm min-h-[100px]" />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm">Call to Action (CTA)</CardTitle>
                            <CardDescription>Tell them what to do next</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Textarea defaultValue={script.cta || ""} className="font-mono text-sm min-h-[80px]" />
                        </CardContent>
                    </Card>

                    <Card className="mt-auto">
                        <CardHeader>
                            <CardTitle className="text-sm">Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between text-sm">
                                <span>Current State:</span>
                                <span className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 px-2 py-1 rounded font-medium text-xs">{script.status}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
