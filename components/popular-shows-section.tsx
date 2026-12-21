"use client"

import React, { useState, useRef } from "react"
import Link from "next/link"
import { Radio, ChevronRight, Headphones, ChevronLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAudio } from "@/components/audio-context"
import { STATIONS } from "@/lib/stations"

interface ShowItem {
  id: string
  name: string
  host: string
  image: string
  stationId: string
  language: "hindi" | "telugu"
  stationLabel: string
  time: string
  description: string
}

// Complete line-up of host show posters (Mana Muchatlu removed)
const ALL_SHOWS: ShowItem[] = [
  {
    id: "show-zara-muskurao",
    name: "Zara Muskurao",
    host: "RJ Amritha",
    image: "/images/hosts/zara-muskurao.jpeg",
    stationId: STATIONS.Hindi.id,
    language: "hindi",
    stationLabel: "99.9 FM-HD4",
    time: "Mon - Sat 7:00 AM – 10:00 AM EST",
    description: "Your daily companion with high-octane Bollywood hits, community updates, cheerful banter, and feel-good music vibes.",
  },
  {
    id: "show-triangle-tunes",
    name: "Triangle Tunes and Talks",
    host: "Monika Joshi",
    image: "/images/hosts/triangle-tunes.jpeg",
    stationId: STATIONS.Hindi.id,
    language: "hindi",
    stationLabel: "99.9 FM-HD4",
    time: "Weekdays 10:00 AM – 1:00 PM EST",
    description: "Your daily soundtrack for the workday with current chartbusters, lifestyle conversations, and Triangle community highlights.",
  },
  {
    id: "show-bollywood-bliss",
    name: "Bollywood Bliss",
    host: "Bharti Rathore",
    image: "/images/hosts/bollywood-bliss.jpeg",
    stationId: STATIONS.Hindi.id,
    language: "hindi",
    stationLabel: "99.9 FM-HD4",
    time: "Daily 1:00 PM – 3:00 PM EST",
    description: "An afternoon escape through timeless romantic tracks, soulful acoustic melodies, and cinema nostalgia.",
  },
  {
    id: "show-idhar-udhar",
    name: "Idhar Udhar Ki Baatein",
    host: "Arpit Tandon",
    image: "/images/hosts/idhar-udhar-ki-baatein.webp",
    stationId: STATIONS.Hindi.id,
    language: "hindi",
    stationLabel: "99.9 FM-HD4",
    time: "Wednesdays 5:00 PM – 7:00 PM ET",
    description: "Witty commentary, viral diaspora trends, quirky humor, and lively listener call-ins on current affairs.",
  },
  {
    id: "show-sunn-zarra",
    name: "Sunn Zarra",
    host: "Prachi",
    image: "/images/hosts/Prachi.png",
    stationId: STATIONS.Hindi.id,
    language: "hindi",
    stationLabel: "99.9 FM-HD4",
    time: "Tuesdays 3:00 PM – 5:00 PM EST",
    description: "Dil Se... Har Sur Aapke Naam: join Prachi on Sunn Zarra for soulful melodies, musical nostalgia, and heartfelt conversations.",
  },
  {
    id: "show-dil-se-desi",
    name: "Dil Se Desi With Van",
    host: "Van Bhandari",
    image: "/images/hosts/dil-se-desi.jpeg",
    stationId: STATIONS.Hindi.id,
    language: "hindi",
    stationLabel: "99.9 FM-HD4",
    time: "Saturdays 12:00 PM – 2:00 PM ET",
    description: "An evening drive-time show featuring Chai Pe Charcha, business leader spotlights, and music.",
  },
  {
    id: "show-hello-vaishnavi",
    name: "Hello Vaishnavi",
    host: "Vaishnavi Palleda",
    image: "/images/hosts/hello-vaishnavi.jpeg",
    stationId: STATIONS.Hindi.id,
    language: "hindi",
    stationLabel: "99.9 FM-HD4",
    time: "Thursdays 5:00 PM – 7:00 PM EST",
    description: "Candid conversations with Indian cultural leaders, immigration specialists, health gurus, and exclusive celebrity interviews.",
  },
  {
    id: "show-aaj-ki-shaam",
    name: "Aaj Ki Shaam",
    host: "Jyoti",
    image: "/images/hosts/Aaj Ki Shaam-jyoti kae naam.png",
    stationId: STATIONS.Hindi.id,
    language: "hindi",
    stationLabel: "99.9 FM-HD4",
    time: "Fridays 5:00 PM – 7:00 PM ET",
    description: "Unwind after a busy week with soulful melodies, local events, and heartwarming stories.",
  },
  {
    id: "show-both-and-beyond",
    name: "Both & Beyond",
    host: "Aarna & Aarini",
    image: "/images/hosts/both-and-beyond.png",
    stationId: STATIONS.Hindi.id,
    language: "hindi",
    stationLabel: "99.9 FM-HD4",
    time: "Mondays 4:00 PM – 5:00 PM ET",
    description: "A Hindi show hosted by Aarna and Aarini.",
  },
  {
    id: "show-nirvana-nights",
    name: "Nirvana Nights",
    host: "Parag",
    image: "/images/hosts/nirvana-nights.png",
    stationId: STATIONS.Hindi.id,
    language: "hindi",
    stationLabel: "99.9 FM-HD4",
    time: "Daily 7:00 PM – 10:00 PM EST",
    description: "Late-night unwind with soulful acoustic notes, timeless Bollywood classics, and unplugged melodies.",
  },
  {
    id: "show-geet-bazaar",
    name: "Geet Bazaar",
    host: "Dr. Taj & Dr. Caldwell",
    image: "/images/hosts/geet-bazaar.webp",
    stationId: STATIONS.Hindi.id,
    language: "hindi",
    stationLabel: "99.9 FM-HD4",
    time: "Sundays 10:00 AM – 12:00 PM & 10:00 PM – 12:00 AM ET",
    description: "A long-running weekend favorite featuring nostalgic songs, ghazals, classic film music, and rich musical context.",
  },
  {
    id: "show-chinna-mata",
    name: "Chinna Mata",
    host: "Priya",
    image: "/images/hosts/chinna-mata.webp",
    stationId: STATIONS.Telugu.id,
    language: "telugu",
    stationLabel: "99.9 FM-HD3 Telugu",
    time: "Mornings 7:00 AM – 10:00 AM EST",
    description: "Wake up with the best Telugu melodies, Telugu diaspora news, family chit-chat, and positive energy on HD3.",
  },
  {
    id: "show-sardaga-with-shilpika",
    name: "Sardaga with Shilpika",
    host: "Shilpika",
    image: "/images/hosts/sardaga-with-shilpika.webp",
    stationId: STATIONS.Telugu.id,
    language: "telugu",
    stationLabel: "99.9 FM-HD3 Telugu",
    time: "Wednesdays 12:00 PM – 3:00 PM ET",
    description: "A Telugu radio show with fun, music, and more.",
  },
  {
    id: "show-rtv-news",
    name: "RTV Telugu Daily News",
    host: "RTV News Team",
    image: "/images/rtv/rtv-news-poster.jpg",
    stationId: STATIONS.Telugu.id,
    language: "telugu",
    stationLabel: "99.9 FM-HD3 Telugu",
    time: "Daily Bulletins",
    description: "Daily Telugu news bulletin on 99.9 FM-HD3 covering national politics, Andhra Pradesh & Telangana headlines.",
  },
]

export function PopularShowsSection() {
  const [filter, setFilter] = useState<"all" | "hindi" | "telugu">("all")
  const { playStation, currentStation, isPlaying } = useAudio()
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const filteredShows = ALL_SHOWS.filter((show) => {
    if (filter === "all") return true
    return show.language === filter
  })

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 260
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section id="shows" className="relative overflow-hidden border-b border-border bg-background py-10 text-foreground sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-7 md:flex-row md:items-end">
          <div>
            <div className="mb-1.5 flex items-center gap-2">
              <Radio className="h-3.5 w-3.5 text-primary" aria-hidden />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-primary">
                Hindi &amp; Telugu On-Air Lineup
              </span>
            </div>
            <h2 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
              Our Radio Shows
            </h2>
            <p className="mt-1 max-w-2xl text-xs font-medium text-muted-foreground sm:text-sm">
              Hindi and Telugu music, local news, interviews, and community voices—hosted by the people who make Radio Nyra feel like home.
            </p>
          </div>

          {/* Controls: Filter Tabs + Sliding Arrows */}
          <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
            {/* Filter Tabs */}
            <div className="flex items-center gap-1 rounded-full border border-border bg-muted/60 p-1">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider transition-all ${
                  filter === "all" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                All ({ALL_SHOWS.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter("hindi")}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider transition-all ${
                  filter === "hindi" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Hindi (HD4)
              </button>
              <button
                type="button"
                onClick={() => setFilter("telugu")}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider transition-all ${
                  filter === "telugu" ? "bg-amber-500 text-[#0b1631] shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Telugu (HD3)
              </button>
            </div>

            {/* Sliding Arrow Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Slide Left"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all hover:border-primary hover:bg-primary hover:text-white active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Slide Right"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all hover:border-primary hover:bg-primary hover:text-white active:scale-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Sliding Carousel Container with Fading Edges */}
        <div className="relative">
          {/* Fading left & right edge gradients */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-background to-transparent sm:w-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-background to-transparent sm:w-10" />

          {/* The Horizontal Sliding Track */}
          <div
            ref={scrollContainerRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 pb-3"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {filteredShows.map((show) => {
              const isThisStationPlaying = isPlaying && currentStation.id === show.stationId
              const isTelugu = show.language === "telugu"

              return (
                <div
                  key={show.id}
                  className="group flex w-56 shrink-0 snap-center flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:border-primary/45 hover:shadow-md sm:w-64"
                >
                  <div>
                    {/* Host Show Poster Image */}
                    <div className="relative aspect-square w-full overflow-hidden bg-muted">
                      <img
                        src={show.image}
                        alt={`${show.name} hosted by ${show.host}`}
                        width={256}
                        height={256}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          const target = e.currentTarget
                          target.src = "/images/radio-nyra-logo.jpg"
                        }}
                      />
                      <span
                        className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider shadow ${
                          isTelugu
                            ? "bg-amber-400 text-[#0b1631]"
                            : "bg-primary text-white"
                        }`}
                      >
                        {isTelugu ? "Telugu · HD3" : "Hindi · HD4"}
                      </span>
                    </div>

                    {/* Show Details */}
                    <div className="p-4">
                      <h3 className="truncate text-sm font-black leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-base">
                        {show.name}
                      </h3>
                      <p className="mt-1 truncate text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        Hosted by <span className="text-foreground">{show.host}</span>
                      </p>
                      <p className="mt-1 truncate text-[11px] text-muted-foreground">{show.time}</p>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="px-4 pb-4">
                    <Button
                      onClick={() => playStation(show.stationId)}
                      variant={isThisStationPlaying ? "default" : "outline"}
                      size="sm"
                      className={`flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full text-xs font-bold transition-all ${
                        isThisStationPlaying
                          ? "bg-primary text-white hover:bg-primary/90"
                          : "border-border bg-background hover:border-primary hover:bg-primary hover:text-white"
                      }`}
                    >
                      <Headphones className="h-3.5 w-3.5" aria-hidden />
                      <span>{isThisStationPlaying ? "Now Playing" : "Tune In"}</span>
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="mt-5 flex justify-center sm:justify-end">
          <Link
            href="/schedule"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline sm:text-sm"
          >
            View full weekly schedule <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
