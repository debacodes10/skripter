export const dynamic = "force-dynamic";
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { createScript } from "@/app/actions/script"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function NewScriptPage() {
    const session = await auth()
    if (!session?.user?.id) return null

    const persona = await prisma.creatorProfile.findUnique({
        where: { userId: session.user.id }
    })

    return (
        <div className="space-y-8 max-w-3xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Generate Script</h1>
                <p className="text-muted-foreground">Create AI-tailored content based on your profile.</p>
            </div>

            {!persona ? (
                <Card className="border-red-200 bg-red-50 dark:bg-red-950/20">
                    <CardContent className="pt-6">
                        <p className="text-red-600 dark:text-red-400 font-medium">No Persona Found</p>
                        <p className="text-sm mt-1 text-red-500">You must analyze a social profile first before generating scripts.</p>
                        <Link href="/dashboard/profile" className="mt-4 block">
                            <Button>Go to Social Profiles</Button>
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <Card>
                    <CardHeader>
                        <CardTitle>Content Details</CardTitle>
                        <CardDescription>Tell us what you want to talk about.</CardDescription>
                    </CardHeader>
                    <form action={createScript}>
                        <CardContent className="space-y-6">
                            <div className="space-y-2 text-left">
                                <Label htmlFor="platform">Target Platform</Label>
                                <select id="platform" name="platform" className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
                                    <option value="youtube">YouTube (Full Video)</option>
                                    <option value="reels">Instagram Reels / TikTok</option>
                                    <option value="twitter">X / Twitter Thread</option>
                                    <option value="linkedin">LinkedIn Post</option>
                                </select>
                            </div>

                            <div className="space-y-2 text-left">
                                <Label htmlFor="topic">Topic or Idea</Label>
                                <Textarea
                                    id="topic"
                                    name="topic"
                                    placeholder="e.g. 3 ways to speed up Next.js builds"
                                    className="h-24"
                                    required
                                />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" className="w-full">Generate Content (Uses AI)</Button>
                        </CardFooter>
                    </form>
                </Card>
            )}
        </div>
    )
}
