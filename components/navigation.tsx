"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { ChevronDown, Headphones, Menu, Moon, Pause, Play, Sun, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useAudio } from "@/components/audio-context"
import { showAudioPlayer } from "@/lib/audio-player-utils"
import { SiteSearch } from "@/components/site-search"
import { SOCIAL_LINKS } from "@/lib/site-data"
import { SocialBrandIcon } from "@/components/social-brand-icon"

const navigationSections = [
  { label: "Shows", links: [{ href: "/shows", label: "Shows & Schedule" }] },
  {
    label: "Community",
    links: [
      { href: "/events", label: "Events" },
      { href: "/festival-calendar", label: "Festival Calendar" },
      { href: "/gallery", label: "Gallery" },
      { href: "/community-impact", label: "Community Impact" },
      { href: "/listener-voice", label: "Listener Voice" },
    ],
  },
  {
    label: "Media",
    links: [
      { href: "/news", label: "News & Updates" },
      { href: "/podcasts", label: "Podcasts & Interviews" },
      { href: "/youtube", label: "Videos & YouTube" },
      { href: "/rtv-news", label: "RTV Telugu News" },
    ],
  },
  {
    label: "Our Services",
    links: [
      { href: "/advertise", label: "Advertise with us" },
      { href: "/creative-studio", label: "Creative Studio" },
      { href: "/advertiser-success-stories", label: "Success Stories" },
    ],
  },
  { label: "About", links: [{ href: "/about", label: "About Us" }] },
  { label: "Contact", links: [{ href: "/contact", label: "Contact Us" }] },
]

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])
  const isDark = mounted && resolvedTheme === "dark"

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="h-9 w-9 rounded-full text-foreground hover:bg-muted"
    >
      {isDark ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
    </Button>
  )
}

export function Navigation() {
  const { isPlaying, currentStation, pause } = useAudio()
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!openMenu) return
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null)
    }
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [openMenu])

  const handleListenClick = () => {
    if (isPlaying) {
      pause()
    } else {
      showAudioPlayer()
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 text-foreground shadow-sm backdrop-blur-xl supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-2.5 px-3 sm:gap-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open navigation menu" className="h-10 w-10 shrink-0 rounded-full xl:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex w-[min(88vw,360px)] flex-col border-border bg-background p-0 text-foreground">
              <SheetHeader className="border-b border-border px-6 py-5 text-left">
                <SheetTitle className="flex items-center gap-3 text-left">
                  <img src="/images/radio-nyra-logo.png" alt="" className="h-11 w-11 rounded-full border border-border object-cover" />
                  <span>
                    <span className="block text-lg font-black tracking-tight">Radio Nyra</span>
                    <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-primary">Hindi · Telugu · Community</span>
                  </span>
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-6 py-5">
                <div className="grid gap-5">
                  <div className="grid gap-0.5">
                    <SheetClose asChild>
                      <Link href="/" className="flex min-h-11 items-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors hover:bg-muted hover:text-primary">
                        Home
                      </Link>
                    </SheetClose>
                  </div>
                  {navigationSections.map((section) => (
                    <section key={section.label} aria-labelledby={`mobile-nav-${section.label.toLowerCase().replace(/\s+/g, "-")}`}>
                      <h2 id={`mobile-nav-${section.label.toLowerCase().replace(/\s+/g, "-")}`} className="px-4 text-[10px] font-extrabold uppercase tracking-[.18em] text-muted-foreground">{section.label}</h2>
                      <div className="mt-1 grid gap-0.5">
                        {section.links.map((item) => (
                          <SheetClose asChild key={item.href}>
                            <Link href={item.href} className="flex min-h-11 items-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors hover:bg-muted hover:text-primary">
                              {item.label}
                            </Link>
                          </SheetClose>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </nav>
              <div className="space-y-3 border-t border-border bg-muted/30 p-5">
                <div className="grid grid-cols-2 gap-2">
                  <SheetClose asChild>
                    <Button asChild variant="outline" className="h-11 rounded-full font-bold">
                      <Link href="/youtube"><Youtube className="mr-2 h-4 w-4 text-primary" />Watch</Link>
                    </Button>
                  </SheetClose>
                  <SheetClose asChild>
                    <Button onClick={() => showAudioPlayer()} className="h-11 rounded-full font-bold">
                      <Headphones className="mr-2 h-4 w-4" />Listen Live
                    </Button>
                  </SheetClose>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-2">
                  <span className="text-xs font-semibold text-muted-foreground">Appearance</span>
                  <ThemeToggle />
                </div>

                {/* Social Media Links */}
                <div className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-2.5">
                  <span className="text-xs font-semibold text-muted-foreground">Follow Us</span>
                  <div className="flex items-center gap-2">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.id === "spotify" ? "Listen to Radio Nyra podcasts on Spotify" : `Follow Radio Nyra USA on ${social.label}`}
                        title={social.id === "spotify" ? "Listen to Radio Nyra podcasts on Spotify" : `Follow Radio Nyra USA on ${social.label}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <SocialBrandIcon platform={social.id} className="h-[18px] w-[18px]" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Link href="/" className="group flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3" aria-label="Radio Nyra home">
            <img src="/images/radio-nyra-logo.png" alt="Radio Nyra logo" width={44} height={44} fetchPriority="high" className="h-10 w-10 rounded-full border border-border bg-white object-cover shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11" />
            <span className="min-w-0">
              <span className="block truncate text-[17px] font-black leading-none tracking-tight sm:text-lg">Radio Nyra</span>
              <span className="mt-1 block whitespace-nowrap text-[8px] font-extrabold uppercase tracking-[0.11em] text-primary sm:text-[9px] sm:tracking-[0.13em]">Community Media Network USA</span>
            </span>
          </Link>
        </div>

        <nav ref={navRef} aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">
          {navigationSections.map((section) => {
            const directLink = section.links.length === 1
            if (directLink) {
              const item = section.links[0]
              return (
                <Link
                  key={section.label}
                  href={item.href}
                  className="whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:text-primary"
                >
                  {section.label}
                </Link>
              )
            }

            const isOpen = openMenu === section.label
            return (
              <div key={section.label} className="relative">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenMenu(isOpen ? null : section.label)}
                  className="flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {section.label}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180 text-primary" : ""}`} aria-hidden />
                </button>
                {isOpen && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full z-50 mt-2 min-w-56 rounded-2xl border border-border bg-popover p-2 text-popover-foreground shadow-xl"
                  >
                    {section.links.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        onClick={() => setOpenMenu(null)}
                        className="flex min-h-10 items-center rounded-xl px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted hover:text-primary focus-visible:bg-muted"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden md:block"><SiteSearch /></div>
          <div className="hidden sm:block"><ThemeToggle /></div>
          <Button asChild variant="outline" size="sm" className="hidden h-10 rounded-full border-border px-3.5 text-xs font-bold lg:inline-flex">
            <Link href="/youtube" aria-label="Watch on YouTube" title="Watch on YouTube">
              <Youtube className="mr-1.5 h-4 w-4 text-primary" aria-hidden />
              Watch
            </Link>
          </Button>
          <Button
            onClick={handleListenClick}
            size="sm"
            aria-label={isPlaying ? `Pause ${currentStation.name}` : "Listen Live to Radio Nyra"}
            title={isPlaying ? `Playing ${currentStation.name}` : "Listen Live"}
            className="h-10 rounded-full bg-primary px-3.5 text-xs font-extrabold text-primary-foreground shadow-sm shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-md sm:px-5 sm:text-[13px]"
          >
            {isPlaying ? (
              <>
                <span className="relative mr-1.5 hidden h-2 w-2 sm:inline-flex">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                <Pause className="mr-1 h-3.5 w-3.5 fill-current sm:mr-1.5" aria-hidden />
                <span className="hidden sm:inline">On Air</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current sm:mr-1.5" aria-hidden />
                <span className="ml-1.5 sm:ml-0">Listen Live</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  )
}
