// Dummy scraper for MVP purposes
export async function scrapeSocialProfile(platform: string, url: string) {
    console.log(`Scraping ${platform} at ${url}...`)

    // Simulate network delay
    await new Promise(res => setTimeout(res, 1500))

    // Return mocked generic data based on platform
    if (platform === 'youtube') {
        return {
            bio: "Tech tutorials and deep dives",
            recentPosts: [
                { title: "I built a SaaS in 10 minutes", views: 50000, type: "video" },
                { title: "Stop using Redux (do this instead)", views: 120000, type: "video" }
            ]
        }
    }

    if (platform === 'twitter') {
        return {
            bio: "Building cool things on the internet. Next.js enthusiast.",
            recentPosts: [
                { text: "Just deployed my new project! The stack is insane. 🚀 #buildinpublic", metrics: { likes: 100, retweets: 5 } },
                { text: "Hot take: CSS modules are strictly better than Tailwind for huge teams.", metrics: { likes: 500, retweets: 40 } }
            ]
        }
    }

    return {
        bio: "Content creator",
        recentPosts: [
            { text: "My thoughts on the industry...", views: 1000 }
        ]
    }
}
