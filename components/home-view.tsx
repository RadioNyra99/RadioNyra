import Link from "next/link"
import { ArrowRight, CalendarDays, MapPin, Quote, Star } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { FrequencyBar } from "@/components/frequency-bar"
import { Footer } from "@/components/footer"
import { LiveNowHero } from "@/components/live-now-hero"
import { FeaturedVideoGrid } from "@/components/featured-video-grid"
import { AudienceReachSection, YoutubeAnalyticsSection } from "@/components/home-reach-sections"
import { PartnersMarquee } from "@/components/partners-marquee"
import { PopularShowsSection } from "@/components/popular-shows-section"
import { SongRequestBanner } from "@/components/song-request-banner"
import { getRecentYouTubeUploads } from "@/lib/content-discovery"
import { RADIO_CONTENT, RADIO_EVENTS } from "@/lib/radio-content"

const featuredTestimonial = RADIO_CONTENT.testimonials[0]

export function HomeView() {
  const event = RADIO_EVENTS[0]

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      <Navigation />
      <FrequencyBar />
      <main>
        {/* 1. Hero + Live Now Console + Raleigh-Durham Dial Strip */}
        <LiveNowHero />

        {/* 2. Listener-first On-Air Shows Lineup */}
        <PopularShowsSection />

        {/* 3. Community Pulse: Song Request & Featured Community Event */}
        <section className="border-b border-border bg-muted/35 py-12 sm:py-16" aria-labelledby="community-pulse-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-primary">
                  Indian Subcontinent Community Pulse
                </p>
                <h2 id="community-pulse-heading" className="mt-1.5 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                  Voices, music &amp; events across the Triangle
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold sm:text-sm">
                <Link href="/events" className="inline-flex items-center gap-1.5 text-primary hover:underline">
                  All events <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
                <Link href="/festival-calendar" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground hover:underline">
                  Festival calendar <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>

            <div className={`grid items-stretch gap-6 ${event ? "lg:grid-cols-2" : "mx-auto max-w-4xl"}`}>
              <SongRequestBanner />

              {event && (
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
                  <div className="grid flex-1 sm:grid-cols-[.9fr_1.1fr]">
                    <div className="relative h-[22rem] bg-black sm:h-auto sm:min-h-80">
                      <img src={event.image} alt={event.title} loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
                      <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-white">Radio Nyra event</span>
                    </div>
                    <div className="flex flex-col justify-center p-6 sm:p-7">
                      <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-primary">Community calendar</p>
                      <h3 className="mt-2 text-2xl font-black tracking-tight">{event.title}</h3>
                      <p className="mt-3 flex items-start gap-2 text-xs text-muted-foreground sm:text-sm">
                        <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{event.date} · {event.time} (doors {event.doors})
                      </p>
                      <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{event.venue}, {event.location}
                      </p>
                      <p className="mt-4 text-sm font-extrabold text-foreground">{event.offer}</p>
                      <a href={event.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex h-10 w-fit items-center gap-2 rounded-full bg-primary px-5 text-xs font-bold text-white transition-colors hover:bg-primary/90 sm:text-sm">
                        Get tickets <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              )}
            </div>
          </div>
        </section>

        {/* 4. Listen Anywhere Platforms & Verified Audience Reach */}
        <AudienceReachSection />

        {/* 5. Latest YouTube Stories */}
        <FeaturedVideoGrid videos={getRecentYouTubeUploads(4)} />

        {/* 6. Verified YouTube Channel Impact */}
        <YoutubeAnalyticsSection />

        {/* 7. Community & Business Partners */}
        <section className="border-y border-border bg-background py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
            <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-muted-foreground">Community and business partners</p>
            <div className="mt-5"><PartnersMarquee /></div>
            <Link href="/advertise" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
              Advertise with Radio Nyra <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* 8. Partner Voices Testimonial */}
        {featuredTestimonial && (
          <section className="bg-[#0b1631] py-12 text-white sm:py-16">
            <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-[auto_1fr] md:gap-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-red-300">
                <Quote className="h-6 w-6" aria-hidden />
              </div>
              <div className="max-w-4xl">
                <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-red-300">Partner voices</p>
                <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                  Community is at the heart of every story.
                </h2>
                <div className="mt-4 flex gap-1 text-amber-300" aria-label={`${featuredTestimonial.rating ?? 5} out of 5 stars`}>
                  {Array.from({ length: featuredTestimonial.rating ?? 5 }, (_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-5 text-base font-medium leading-relaxed text-white/80 sm:text-lg">
                  &ldquo;{featuredTestimonial.content}&rdquo;
                </blockquote>
                <div className="mt-5 flex flex-col gap-3 border-t border-white/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-extrabold">
                    {featuredTestimonial.name}
                    <span className="ml-2 font-medium text-white/50">· {featuredTestimonial.role}</span>
                  </p>
                  <Link href="/testimonials" className="inline-flex items-center gap-2 text-sm font-bold text-red-300 hover:text-white">
                    More partner stories <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
