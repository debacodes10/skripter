export const dynamic = "force-dynamic";
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { revalidatePath } from "next/cache"
import { analyzeProfiles } from "@/app/actions/profile"

export default async function ProfilePage() {
    const session = await auth()

    if (!session?.user?.id) return null

    const profiles = await prisma.socialProfile.findMany({
        where: { userId: session.user.id }
    })

    const creatorProfile = await prisma.creatorProfile.findUnique({
        where: { userId: session.user.id }
    })

    async function addProfile(formData: FormData) {
        "use server"
        const session = await auth()
        if (!session?.user?.id) return

        const platform = formData.get("platform") as string
        const url = formData.get("url") as string

        if (!platform || !url) return

        await prisma.socialProfile.create({
            data: {
                userId: session.user.id,
                platform,
                url,
                handle: "New Connection"
            }
        })

        revalidatePath("/dashboard/profile")
    }

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Social Profiles</h1>
                <p className="text-muted-foreground">Manage your connected social accounts.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Add New Profile</CardTitle>
                    <CardDescription>Connect a new content source for analysis.</CardDescription>
                </CardHeader>
                <form action={addProfile}>
                    <CardContent className="space-y-4">
                        <div className="flex gap-4 items-end">
                            <div className="space-y-2 flex-1">
                                <label htmlFor="platform" className="text-sm font-medium leading-none">Platform</label>
                                <select id="platform" name="platform" className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
                                    <option value="youtube">YouTube</option>
                                    <option value="twitter">X / Twitter</option>
                                    <option value="linkedin">LinkedIn</option>
                                    <option value="tiktok">TikTok</option>
                                </select>
                            </div>
                            <div className="space-y-2 flex-[2]">
                                <label htmlFor="url" className="text-sm font-medium leading-none">Profile URL</label>
                                <Input id="url" name="url" placeholder="https://..." required />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit">Connect Account</Button>
                    </CardFooter>
                </form>
            </Card>

            <div className="space-y-4">
                <h2 className="text-xl font-semibold">Connected Accounts</h2>
                {profiles.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No accounts connected yet. Connect one above to start building your AI persona.</p>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {profiles.map((profile: { id: string; platform: string; url: string }) => (
                            <Card key={profile.id}>
                                <CardHeader className="pb-3">
                                    <CardTitle className="text-lg capitalize">{profile.platform}</CardTitle>
                                    <CardDescription className="truncate">{profile.url}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-sm">
                                        Status: <span className="text-green-600 font-medium whitespace-nowrap">Connected</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

            <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle>Creator Persona</CardTitle>
                    <CardDescription>Based on analyzing your connected accounts</CardDescription>
                </CardHeader>
                <CardContent>
                    {creatorProfile ? (
                        <div className="space-y-4 text-sm mt-4">
                            <div className="grid grid-cols-3 gap-2 border-b pb-2">
                                <span className="font-semibold text-muted-foreground">Niche</span>
                                <span className="col-span-2">{creatorProfile.niche}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 border-b pb-2">
                                <span className="font-semibold text-muted-foreground">Tone</span>
                                <span className="col-span-2">{creatorProfile.tone}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 border-b pb-2">
                                <span className="font-semibold text-muted-foreground">Audience</span>
                                <span className="col-span-2">{creatorProfile.audience}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 border-b pb-2">
                                <span className="font-semibold text-muted-foreground">Content Pillars</span>
                                <span className="col-span-2 flex gap-2 flex-wrap">
                                    {creatorProfile.pillars?.map((p: string) => (
                                        <span key={p} className="bg-white dark:bg-zinc-800 px-2 py-1 rounded-md text-xs border">{p}</span>
                                    ))}
                                </span>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                <span className="font-semibold text-muted-foreground">Style Notes</span>
                                <span className="col-span-2 italic text-muted-foreground">"{creatorProfile.postingStyle}"</span>
                            </div>

                            <form action={analyzeProfiles} className="pt-4">
                                <Button variant="outline">Re-analyze Profiles</Button>
                            </form>
                        </div>
                    ) : (
                        <>
                            <p className="text-sm text-muted-foreground">
                                Connect at least one profile and click "Generate Persona" to analyze your tone and topics.
                            </p>
                            <form action={analyzeProfiles}>
                                <Button className="mt-4" disabled={profiles.length === 0}>Generate Persona</Button>
                            </form>
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
