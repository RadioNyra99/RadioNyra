import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { FrequencyBar } from "@/components/frequency-bar"
import { Footer } from "@/components/footer"
import { SocialHub } from "@/components/social-hub"

export const metadata: Metadata = {
    title: "Social Media Hub | Radio Nyra USA",
    description: "Connect with Radio Nyra USA on Instagram, Facebook, YouTube, TikTok, and X, plus WhatsApp and community channels.",
    alternates: { canonical: "/social-hub" },
}

export default function SocialHubPage() {
    return (
        <div className="min-h-screen bg-background font-sans">
            <Navigation />
            <FrequencyBar />
            <main className="py-8">
                <SocialHub />
            </main>
            <Footer />
        </div>
    )
}
