"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { Pause, Play, CalendarDays, ChevronRight, Music2, Youtube, Radio } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAudio } from "@/components/audio-context"
import { STATIONS } from "@/lib/stations"
import { cn } from "@/lib/utils"
import { getLiveHindiShow, getLiveTeluguShow, getEasternTime, type LiveShowInfo, type EasternTime } from "@/lib/live-schedule-service"
import { HomeFrequencyBanner } from "@/components/home-frequency-banner"
import { SOCIAL_LINKS } from "@/lib/site-data"
import { SocialBrandIcon } from "@/components/social-brand-icon"

/**
 * Live radio hero — immediately establishes Radio Nyra as the Indian
 * Subcontinent radio and community platform with prominent dual-station
 * live listening actions and a real-time On Air studio panel.
 */

function ShowNowCard({
  show,
  active,
  playing,
  onPlay,
  badgeLabel,
  accentClass,
  buttonActiveClass,
}: {
  show: LiveShowInfo
  active: boolean
  playing: boolean
  onPlay: () => void
  badgeLabel: string
  accentClass: string
  buttonActiveClass: string
}) {
  const hostLabel = show.host && show.host.trim().length > 0 ? show.host : "Radio Nyra"
  const isThisPlaying = active && playing

  return (
    <div
      className={cn(
        "group flex flex-col gap-3.5 rounded-2xl border p-4 backdrop-blur-md transition-all sm:flex-row sm:items-center sm:p-4.5",
        isThisPlaying
          ? "border-amber-400/50 bg-[#102044]/90 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
          : "border-white/15 bg-[#0b1631]/75 hover:border-white/30 hover:bg-[#0e1b3c]/85",
      )}
    >
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-black sm:h-[88px] sm:w-[88px]">
        <img
          src={show.image}
          alt={`${show.title} on ${show.station === "hindi" ? "Radio Nyra Hindi" : "Radio Nyra Telugu"}`}
          loading="eager"
          width={88}
          height={88}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={cn(
            "absolute left-1.5 top-1.5 rounded px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider shadow",
            accentClass,
          )}
        >
          {badgeLabel}
        </span>
        {isThisPlaying && (
          <span className="absolute inset-0 flex items-center justify-center gap-1 bg-black/45" aria-hidden>
            <span className="h-3 w-1 animate-[waveAnimation_0.8s_ease-in-out_infinite] rounded-full bg-white" />
            <span className="h-5 w-1 animate-[waveAnimation_0.8s_ease-in-out_infinite_150ms] rounded-full bg-white" />
            <span className="h-2 w-1 animate-[waveAnimation_0.8s_ease-in-out_infinite_300ms] rounded-full bg-white" />
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-white/65">
            {show.station === "hindi" ? "Hindi · 99.9 FM HD4" : "Telugu · 99.9 FM HD3"}
          </p>
          {isThisPlaying && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-red-300">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Playing
            </span>
          )}
        </div>
        <h3 className="mt-1 truncate text-base font-extrabold tracking-tight text-white sm:text-lg">
          {show.title}
        </h3>
        <p className="mt-0.5 truncate text-xs font-medium text-white/70 sm:text-sm">
          {hostLabel} · <span className="text-amber-300/90">{show.timeRange}</span>
        </p>
        <p className="mt-1 line-clamp-1 text-xs leading-relaxed text-white/50">{show.description}</p>
      </div>

      <Button
        onClick={onPlay}
        className={cn(
          "h-10 w-full shrink-0 rounded-full px-5 text-xs font-bold uppercase tracking-wider sm:w-auto",
          isThisPlaying
            ? buttonActiveClass
            : "bg-primary text-white hover:bg-primary/90",
        )}
        aria-label={isThisPlaying ? `Pause ${show.title}` : `Listen to ${show.title}`}
      >
        {isThisPlaying ? (
          <>
            <Pause className="mr-1.5 h-3.5 w-3.5 fill-current" /> Pause
          </>
        ) : (
          <>
            <Play className="mr-1.5 h-3.5 w-3.5 fill-current" /> Listen
          </>
        )}
      </Button>
    </div>
  )
}

export function LiveNowHero() {
  const { isPlaying, currentStation, playStation, togglePlay } = useAudio()

  const [liveHindi, setLiveHindi] = useState<LiveShowInfo>(() => getLiveHindiShow())
  const [liveTelugu, setLiveTelugu] = useState<LiveShowInfo>(() => getLiveTeluguShow())
  const [easternTime, setEasternTime] = useState<EasternTime>(() => getEasternTime())

  useEffect(() => {
    const updateShows = () => {
      setLiveHindi(getLiveHindiShow())
      setLiveTelugu(getLiveTeluguShow())
      setEasternTime(getEasternTime())
    }
    updateShows()
    const timer = setInterval(updateShows, 30000)
    return () => clearInterval(timer)
  }, [])

  const isHindiActive = currentStation.id === STATIONS.Hindi.id
  const isTeluguActive = currentStation.id === STATIONS.Telugu.id

  const handleStationClick = (stationId: string) => {
    if (currentStation.id === stationId) togglePlay()
    else playStation(stationId)
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#060d1f] text-white">
        {/* Warm Indian Subcontinent ambient glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(900px 520px at 10% -5%, rgba(239,42,56,0.34), transparent 62%), radial-gradient(760px 440px at 90% 5%, rgba(245,158,11,0.22), transparent 60%), linear-gradient(180deg, #060d1f 0%, #09132b 100%)",
          }}
        />
        {/* Subtle heritage instrument artwork & soft watermark */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
          <img
            src="/images/music-instrument-art.webp"
            alt=""
            width={420}
            height={420}
            decoding="async"
            className="absolute -right-8 top-1/2 hidden h-[420px] w-auto -translate-y-1/2 object-contain opacity-20 mix-blend-screen lg:block xl:right-4"
          />
          <span className="absolute -bottom-8 right-2 select-none text-[18vw] font-black leading-none tracking-tighter text-white/[0.035] sm:text-[14vw]">
            NYRA
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-8 pt-8 sm:px-6 sm:pb-12 sm:pt-14 lg:pb-14 lg:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 xl:gap-14">
            {/* Left: Brand Identity + Primary Live Listening CTAs */}
            <div className="max-w-2xl">
              {/* Eyebrow badge */}
              <div className="mb-4 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-bold backdrop-blur-sm">
                <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.14em] text-red-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                  On Air
                </span>
                <span aria-hidden className="text-white/25">·</span>
                <span className="text-amber-300">Indian Subcontinent Radio &amp; Community</span>
                <span aria-hidden className="hidden text-white/25 sm:inline">·</span>
                <span className="hidden font-semibold text-white/70 sm:inline">{easternTime.formattedTime}</span>
              </div>

              <h1 className="text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[3.1rem]">
                Hindi &amp; Telugu Radio for the{" "}
                <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 bg-clip-text text-transparent">
                  Indian Subcontinent
                </span>{" "}
                Community.
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                Raleigh–Durham&apos;s 24/7 Indian subcontinent community media network—bringing Bollywood music, Telugu hits, local news, live events, and cultural stories across radio, WhatsApp, social media, email, in-store screens, and live gatherings.
              </p>

              {/* Primary Live Listening CTAs */}
              <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  onClick={() => handleStationClick(STATIONS.Hindi.id)}
                  className="h-12 w-full rounded-full bg-primary px-6 text-sm font-extrabold text-white shadow-lg shadow-primary/30 transition-all hover:scale-[1.02] hover:bg-primary/90 sm:w-auto"
                  aria-label={isHindiActive && isPlaying ? "Pause Radio Nyra Hindi" : "Listen Live to Radio Nyra Hindi"}
                >
                  {isHindiActive && isPlaying ? (
                    <Pause className="mr-2 h-4 w-4 fill-current" />
                  ) : (
                    <Play className="mr-2 h-4 w-4 fill-current" />
                  )}
                  {isHindiActive && isPlaying ? "Pause Hindi" : "Listen Live · Hindi"}
                  <span className="ml-2 rounded-full bg-black/20 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white/90">
                    HD4
                  </span>
                </Button>

                <Button
                  onClick={() => handleStationClick(STATIONS.Telugu.id)}
                  variant="outline"
                  className="h-12 w-full rounded-full border-amber-400/45 bg-amber-500/10 px-6 text-sm font-extrabold text-white transition-all hover:scale-[1.02] hover:border-amber-300 hover:bg-amber-500/20 hover:text-white sm:w-auto"
                  aria-label={isTeluguActive && isPlaying ? "Pause Radio Nyra Telugu" : "Listen Live to Radio Nyra Telugu"}
                >
                  {isTeluguActive && isPlaying ? (
                    <Pause className="mr-2 h-4 w-4 fill-current" />
                  ) : (
                    <Play className="mr-2 h-4 w-4 fill-current" />
                  )}
                  {isTeluguActive && isPlaying ? "Pause Telugu" : "Listen Live · Telugu"}
                  <span className="ml-2 rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold tracking-wide text-amber-200">
                    HD3
                  </span>
                </Button>
              </div>

              {/* Quiet secondary navigation links */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-white/70 sm:text-sm">
                <Link
                  href="/schedule"
                  className="group inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <CalendarDays className="h-4 w-4 text-amber-300" aria-hidden />
                  Full schedule
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
                <Link
                  href="/listener-voice"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <Music2 className="h-4 w-4 text-red-400" aria-hidden />
                  Request a song
                </Link>
                <Link
                  href="/youtube"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <Youtube className="h-4 w-4 text-red-400" aria-hidden />
                  Watch on YouTube
                </Link>
              </div>

              {/* Social Media Channels */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
                <span className="mr-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white/50">
                  Connect
                </span>
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.id === "spotify" ? "Listen to Radio Nyra podcasts on Spotify" : `Follow Radio Nyra USA on ${social.label}`}
                    title={social.id === "spotify" ? "Listen to Radio Nyra podcasts on Spotify" : `Follow Radio Nyra USA on ${social.label}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  >
                    <SocialBrandIcon platform={social.id} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Live Now Studio Panel */}
            <div className="relative z-10 flex w-full flex-col gap-3">
              <div className="flex items-center justify-between px-1">
                <p className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/70">
                  <Radio className="h-3.5 w-3.5 text-primary" aria-hidden />
                  On Air Right Now
                </p>
                <span className="text-[11px] font-medium text-white/50 sm:hidden">
                  {easternTime.formattedTime}
                </span>
                <Link
                  href="/shows"
                  className="hidden items-center gap-1 text-[11px] font-bold text-amber-300 transition-colors hover:text-amber-200 sm:inline-flex"
                >
                  All shows <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
              <ShowNowCard
                show={liveHindi}
                active={isHindiActive}
                playing={isPlaying}
                onPlay={() => handleStationClick(STATIONS.Hindi.id)}
                badgeLabel="HD4"
                accentClass="bg-red-600 text-white"
                buttonActiveClass="bg-white text-[#0b1631] hover:bg-white/90"
              />
              <ShowNowCard
                show={liveTelugu}
                active={isTeluguActive}
                playing={isPlaying}
                onPlay={() => handleStationClick(STATIONS.Telugu.id)}
                badgeLabel="HD3"
                accentClass="bg-amber-400 text-[#0b1631]"
                buttonActiveClass="bg-amber-400 text-[#0b1631] hover:bg-amber-300"
              />
            </div>
          </div>
        </div>
      </section>
      <HomeFrequencyBanner />
    </>
  )
}
