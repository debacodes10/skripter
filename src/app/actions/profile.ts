"use server"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { scrapeSocialProfile } from "@/lib/scraper"
import { generateCreatorPersona } from "@/lib/ai"
import { revalidatePath } from "next/cache"

export async function analyzeProfiles() {
    const session = await auth()
    if (!session?.user?.id) return

    const profiles = await prisma.socialProfile.findMany({
        where: { userId: session.user.id }
    })

    if (profiles.length === 0) {
        return
    }

    // 1. Scrape data
    const scrapedData = await Promise.all(
        profiles.map(async (p: { id: string; platform: string; url: string }) => {
            const data = await scrapeSocialProfile(p.platform, p.url)
            // Save raw data to profile
            await prisma.socialProfile.update({
                where: { id: p.id },
                data: { scrapedData: data, lastScraped: new Date() }
            })
            return { platform: p.platform, data }
        })
    )

    // 2. Feed to OpenAI
    const persona = await generateCreatorPersona(scrapedData)

    // 3. Save to CreatorProfile
    await prisma.creatorProfile.upsert({
        where: { userId: session.user.id },
        create: {
            userId: session.user.id,
            tone: persona.tone,
            niche: persona.niche,
            audience: persona.audience,
            pillars: persona.pillars,
            postingStyle: persona.postingStyle,
        },
        update: {
            tone: persona.tone,
            niche: persona.niche,
            audience: persona.audience,
            pillars: persona.pillars,
            postingStyle: persona.postingStyle,
        }
    })

    revalidatePath("/dashboard/profile")
}
