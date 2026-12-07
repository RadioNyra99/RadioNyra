import Link from "next/link"
import { Headphones, Megaphone } from "lucide-react"
import { ADDITIONAL_SOCIAL_LINKS, PODCAST_LINKS, SOCIAL_LINKS } from "@/lib/site-data"
import { RADIO_CONTENT, RADIO_FREQUENCIES } from "@/lib/radio-content"
import { NewsletterSection } from "@/components/newsletter-section"
import { SocialBrandIcon, SpotifyBrandIcon } from "@/components/social-brand-icon"

const quickLinks = [
  { label: "Shows & Schedule", href: "/shows" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Festival Calendar", href: "/festival-calendar" },
  { label: "Community Impact", href: "/community-impact" },
  { label: "Listener Voice", href: "/listener-voice" },
  { label: "News & Updates", href: "/news" },
  { label: "Podcasts & Interviews", href: "/podcasts" },
  { label: "YouTube Videos", href: "/youtube" },
  { label: "RTV Telugu News", href: "/rtv-news" },
  { label: "Video Library", href: "/video-library" },
  { label: "Creative Studio", href: "/creative-studio" },
  { label: "Success Stories", href: "/advertiser-success-stories" },
  { label: "About", href: "/about" },
  { label: "Advertise With Us", href: "/advertise" },
  { label: "Contact", href: "/contact" },
]

export function Footer() {
  return (
    <footer className="bg-[#0b1631] text-white">
      <NewsletterSection />
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-9 sm:px-6">
        <div className="grid gap-9 md:grid-cols-[1.2fr_.8fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Radio Nyra home">
              <img src="/images/radio-nyra-logo.png" alt="Radio Nyra logo" className="h-14 w-14 rounded-full border border-white/20 bg-white object-cover" />
              <span><span className="block text-xl font-black tracking-tight">Radio Nyra</span><span className="mt-1 block text-[9px] font-extrabold uppercase tracking-[.16em] text-white/45">Community Media Network USA</span></span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">Hindi and Telugu community radio, podcasts, news, and stories from Raleigh–Durham, North Carolina.</p>
            <div className="mt-5 flex flex-wrap gap-3" role="group" aria-label="Follow and listen to Radio Nyra">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Radio Nyra USA on ${social.label}`}
                  title={`Follow Radio Nyra USA on ${social.label}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1631]"
                >
                  <SocialBrandIcon platform={social.id} className="h-6 w-6" />
                </a>
              ))}
              {PODCAST_LINKS.map((podcast) => (
                <a
                  key={podcast.label}
                  href={podcast.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Listen to ${podcast.label} on Spotify`}
                  title={`Listen to ${podcast.label} on Spotify`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1631]"
                >
                  <SpotifyBrandIcon className="h-6 w-6" />
                </a>
              ))}
              {ADDITIONAL_SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Radio Nyra USA on ${social.label}`}
                  title={`Follow Radio Nyra USA on ${social.label}`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1631]"
                >
                  <social.icon className={`h-5 w-5 ${social.label === "LinkedIn" ? "text-[#0A66C2]" : "text-[#26A5E4]"}`} aria-hidden />
                </a>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/70">
              <a className="inline-flex items-center gap-2 hover:text-white" href={`tel:${RADIO_CONTENT.contact.phone.replace(/[^+\d]/g, "")}`}><Headphones className="h-3.5 w-3.5 text-red-300" />General: {RADIO_CONTENT.contact.phone}</a>
              <a className="inline-flex items-center gap-2 hover:text-white" href={`tel:${RADIO_CONTENT.contact.businessPhone.replace(/[^+\d]/g, "")}`}><Megaphone className="h-3.5 w-3.5 text-red-300" />Business: {RADIO_CONTENT.contact.businessPhone}</a>
              <a className="hover:text-white" href={`mailto:${RADIO_CONTENT.contact.email}`}>{RADIO_CONTENT.contact.email}</a>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div><h2 className="text-[10px] font-extrabold uppercase tracking-[.18em] text-white/45">Explore</h2><nav aria-label="Footer navigation" className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">{quickLinks.map((item) => <Link key={item.href} href={item.href} className="text-xs font-semibold text-white/75 transition-colors hover:text-white">{item.label}</Link>)}</nav></div>
            <div><h2 className="text-[10px] font-extrabold uppercase tracking-[.18em] text-white/45">Listen</h2><ul className="mt-3 space-y-2 text-xs text-white/75">{RADIO_FREQUENCIES.map((market) => <li key={market.market}><span className="font-bold text-white">{market.market}:</span> {market.channels.join(" · ")}</li>)}</ul></div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-[10px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Radio Nyra. All rights reserved.</p>
          <div className="flex flex-wrap gap-4"><Link href="/privacy-policy" className="hover:text-white/80">Privacy Policy</Link><Link href="/terms-services" className="hover:text-white/80">Terms of Service</Link><a href="https://apps.apple.com/us/app/radio-nyra-raleigh-durham/id6469009980" target="_blank" rel="noopener noreferrer" className="hover:text-white/80">App Store</a><a href="https://play.google.com/store/apps/details?id=com.bb2757c5ba19.app" target="_blank" rel="noopener noreferrer" className="hover:text-white/80">Google Play</a></div>
        </div>
      </div>
    </footer>
  )
}
