import OpenAI from 'openai'

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock-key',
})

// Mock implementation fallback if no key is provided
export async function generateCreatorPersona(scrapedData: any) {
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'mock-key') {
        return {
            tone: "Casual, energetic, educational",
            niche: "Tech, SaaS, Web Development",
            audience: "Beginner to intermediate developers",
            pillars: ["Tutorials", "Behind the scenes", "Career advice"],
            postingStyle: "Uses hooks starting with 'Stop doing X', keeps videos under 60s, lots of jump cuts."
        }
    }

    const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "system",
                content: "You are an expert social media analyst. Analyze the provided content metadata and extract a detailed creator persona. Return JSON with the following keys: tone (string), niche (string), audience (string), pillars (array of strings), postingStyle (string)."
            },
            {
                role: "user",
                content: JSON.stringify(scrapedData)
            }
        ],
        response_format: { type: "json_object" }
    })

    const content = response.choices[0].message.content
    if (!content) throw new Error("Could not parse OpenAI response")
    return JSON.parse(content)
}

export async function generateContentScript(persona: any, platform: string, topic: string) {
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'mock-key') {
        return {
            title: `How to build ${topic}`,
            content: `Here is a quick tip on ${topic}. Make sure to optimize your code!`,
            hook: `Stop doing ${topic} the wrong way!`,
            cta: `Follow for more ${topic} tips!`
        }
    }

    const promptTemplate = `
Platform: ${platform}
Topic: ${topic}
Creator Persona:
- Tone: ${persona.tone}
- Niche: ${persona.niche}
- Audience: ${persona.audience}
- Posting Style: ${persona.postingStyle}

Generate a content script tailored to this platform matching the creator's exact tone and style.
Return JSON with: title (string), hook (string), body (string that represents the main content), cta (string).
  `

    const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "system",
                content: "You are an expert ghostwriter for top social media creators."
            },
            {
                role: "user",
                content: promptTemplate
            }
        ],
        response_format: { type: "json_object" }
    })

    const content = response.choices[0].message.content
    if (!content) throw new Error("Could not parse OpenAI response")
    const parsed = JSON.parse(content)
    return {
        title: parsed.title,
        content: parsed.body,
        hook: parsed.hook,
        cta: parsed.cta
    }
}
