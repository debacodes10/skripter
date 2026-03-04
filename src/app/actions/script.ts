"use server"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { generateContentScript } from "@/lib/ai"
import { redirect } from "next/navigation"

export async function createScript(formData: FormData) {
    const session = await auth()
    if (!session?.user?.id) throw new Error("Unauthorized")

    const platform = formData.get("platform") as string
    const topic = formData.get("topic") as string

    if (!platform || !topic) throw new Error("Missing fields")

    const persona = await prisma.creatorProfile.findUnique({
        where: { userId: session.user.id }
    })

    if (!persona) throw new Error("No Creator Persona found. Please analyze your profile first.")

    let subscription = await prisma.subscription.findUnique({
        where: { userId: session.user.id }
    })

    if (!subscription) {
        subscription = await prisma.subscription.create({
            data: { userId: session.user.id }
        })
    }

    if (subscription.tier === "FREE" && subscription.scriptsGenerated >= 5) {
        throw new Error("Free tier limit reached. Please upgrade to Pro.")
    }

    const content = await generateContentScript(persona, platform, topic)

    // Increment script usage
    await prisma.subscription.update({
        where: { userId: session.user.id },
        data: { scriptsGenerated: { increment: 1 } }
    })

    const script = await prisma.script.create({
        data: {
            userId: session.user.id,
            title: content.title,
            platform,
            topic,
            content: content.content,
            hook: content.hook,
            cta: content.cta,
            status: "GENERATED"
        }
    })

    redirect(`/dashboard/scripts/${script.id}`)
}

export async function updateScriptContent(id: string, newContent: string) {
    const session = await auth()
    if (!session?.user?.id) return { error: "Unauthorized" }

    await prisma.script.update({
        where: { id, userId: session.user.id },
        data: { content: newContent }
    })

    return { success: true }
}
