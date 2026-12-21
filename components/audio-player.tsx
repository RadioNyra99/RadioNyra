"use client"

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react"
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Volume1,
  Users,
  ChevronUp,
  ChevronDown,
  Loader2,
  AlertCircle,
  RotateCcw,
  Check,
  Radio,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useAudio } from "@/components/audio-context"
import { getStationsList, type Station } from "@/lib/stations"
import { trackAudioError, trackEvent } from "@/lib/analytics"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const MAX_AUTO_RETRIES = 5

function getCompactStationLabel(station: Station): string {
  const language = station.language ?? "Live"
  if (station.frequency) {
    return `${language} · ${station.frequency.replace(" FM", "").replace("FM", "")}`.trim()
  }
  return language
}

/**
 * Persistent mini-player.
 *
 * The `<audio>` element stays mounted outside the visibility conditional so
 * collapsing the bar or navigating between routes never interrupts playback.
 * Nothing starts playing until the listener presses play.
 */
export function AudioPlayer() {
  const {
    isPlaying,
    currentStation,
    volume,
    isMuted,
    isLoading,
    error,
    retryTrigger,
    togglePlay,
    play,
    pause,
    retryStream,
    toggleMute,
    setVolume,
    playStation,
    setIsLoading,
    setError,
    metadata,
  } = useAudio()

  const [isCollapsed, setIsCollapsed] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [isOffline, setIsOffline] = useState(false)

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const retryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const stallTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const retryCountRef = useRef(0)
  const lastStartedStationRef = useRef<string | null>(null)
  const externalPauseGuardRef = useRef(false)
  const isPlayingRef = useRef(isPlaying)
  const currentStationRef = useRef(currentStation)

  isPlayingRef.current = isPlaying
  currentStationRef.current = currentStation

  const stations = useMemo(() => getStationsList(), [])

  const clearTimers = useCallback(() => {
    if (retryTimeoutRef.current) {
      clearTimeout(retryTimeoutRef.current)
      retryTimeoutRef.current = null
    }
    if (stallTimeoutRef.current) {
      clearTimeout(stallTimeoutRef.current)
      stallTimeoutRef.current = null
    }
  }, [])

  const reconnectAudio = useCallback((station: Station) => {
    const el = audioRef.current
    if (!el || !station.streamUrl.trim()) return

    externalPauseGuardRef.current = true
    el.pause()
    el.src = station.streamUrl
    el.load()

    if (isPlayingRef.current) {
      el.play().catch((err) => {
        console.warn("Stream reconnect blocked or failed:", err)
      })
    }
  }, [])

  // Listen for browser online / offline transitions for seamless mobile recovery.
  useEffect(() => {
    if (typeof window === "undefined") return
    setIsOffline(!navigator.onLine)

    const handleOffline = () => {
      setIsOffline(true)
      clearTimers()
      if (isPlayingRef.current) {
        setIsLoading(false)
        setError("You appear to be offline. Waiting for connection...")
      }
    }

    const handleOnline = () => {
      setIsOffline(false)
      if (isPlayingRef.current && currentStationRef.current.streamUrl.trim()) {
        retryCountRef.current = 0
        setError(null)
        setIsLoading(true)
        reconnectAudio(currentStationRef.current)
      }
    }

    window.addEventListener("offline", handleOffline)
    window.addEventListener("online", handleOnline)
    return () => {
      window.removeEventListener("offline", handleOffline)
      window.removeEventListener("online", handleOnline)
    }
  }, [clearTimers, reconnectAudio, setError, setIsLoading])

  // Media Session API — lock-screen and headset controls
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return

    navigator.mediaSession.metadata = new MediaMetadata({
      title: metadata.title || `${currentStation.name} Live`,
      artist: "Radio Nyra",
      album: currentStation.name,
      artwork: [
        { src: metadata.artwork || "/images/radio-nyra-logo.jpg", sizes: "96x96", type: "image/jpeg" },
        { src: metadata.artwork || "/images/radio-nyra-logo.jpg", sizes: "192x192", type: "image/jpeg" },
        { src: metadata.artwork || "/images/radio-nyra-logo.jpg", sizes: "512x512", type: "image/jpeg" },
      ],
    })

    navigator.mediaSession.playbackState = isPlaying ? "playing" : "paused"

    const safeHandler = (action: MediaSessionAction, handler: () => void) => {
      try {
        navigator.mediaSession.setActionHandler(action, handler)
      } catch {
        /* browser does not support this media session action */
      }
    }

    safeHandler("play", () => play())
    safeHandler("pause", () => pause())
    safeHandler("stop", () => pause())

    const currentIdx = stations.findIndex((s) => s.id === currentStation.id)
    safeHandler("nexttrack", () => {
      const next = stations[(currentIdx + 1) % stations.length]
      if (next) playStation(next.id)
    })
    safeHandler("previoustrack", () => {
      const prev = stations[(currentIdx - 1 + stations.length) % stations.length]
      if (prev) playStation(prev.id)
    })
  }, [currentStation, metadata, isPlaying, stations, play, pause, playStation])

  // Expands the persistent player and applies caller playback intent.
  useEffect(() => {
    const handleShowPlayer = (event: Event) => {
      setIsCollapsed(false)
      const detail = (event as CustomEvent<{ toggle?: boolean; stationId?: string }>).detail
      if (detail?.stationId) {
        playStation(detail.stationId)
      } else if (detail?.toggle) {
        togglePlay()
      } else {
        play()
      }
    }
    window.addEventListener("showAudioPlayer", handleShowPlayer)
    return () => window.removeEventListener("showAudioPlayer", handleShowPlayer)
  }, [togglePlay, play, playStation])

  // Handle manual retry trigger from context
  useEffect(() => {
    if (retryTrigger === 0) return
    clearTimers()
    retryCountRef.current = 0
    if (currentStationRef.current.streamUrl.trim()) {
      reconnectAudio(currentStationRef.current)
    }
  }, [retryTrigger, clearTimers, reconnectAudio])

  // Reset retries & guards when station changes
  useEffect(() => {
    clearTimers()
    retryCountRef.current = 0
    lastStartedStationRef.current = null
    externalPauseGuardRef.current = true
  }, [currentStation.id, clearTimers])

  // Sync audio element with playback state
  useEffect(() => {
    const el = audioRef.current
    if (!el) return

    if (isPlaying) {
      if (!currentStation.streamUrl.trim()) {
        setIsLoading(false)
        setError(`${currentStation.language ?? "This"} stream is currently unavailable.`)
        return
      }
      if (el.paused) {
        const playPromise = el.play()
        if (playPromise !== undefined) {
          playPromise.catch((err: unknown) => {
            const name = (err as { name?: string })?.name
            if (name === "AbortError") return
            if (name === "NotAllowedError") {
              setIsLoading(false)
              setError("Tap Play to start live audio.")
              pause()
              return
            }
            console.warn("Playback could not start:", err)
          })
        }
      }
    } else {
      clearTimers()
      if (!el.paused) {
        externalPauseGuardRef.current = true
        el.pause()
      }
    }
  }, [isPlaying, currentStation, clearTimers, pause, setError, setIsLoading])

  // Cleanup timers on unmount
  useEffect(() => clearTimers, [clearTimers])

  // Volume & mute sync
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume
    }
  }, [volume, isMuted])

  const handleElementPause = () => {
    if (externalPauseGuardRef.current) {
      externalPauseGuardRef.current = false
      return
    }
    if (isPlayingRef.current) pause()
  }

  const handleElementPlay = () => {
    externalPauseGuardRef.current = false
    if (!isPlayingRef.current) play()
  }

  const handleLoadStart = () => {
    if (isPlayingRef.current) setIsLoading(true)
  }

  const handleCanPlay = () => {
    clearTimers()
    setIsLoading(false)
    setError(null)
    retryCountRef.current = 0
    if (isPlayingRef.current && audioRef.current?.paused) {
      audioRef.current.play().catch(() => {})
    }
  }

  const handlePlaying = () => {
    clearTimers()
    setIsLoading(false)
    setError(null)
    retryCountRef.current = 0
    setHasStarted(true)

    const station = currentStationRef.current
    if (lastStartedStationRef.current !== station.id) {
      lastStartedStationRef.current = station.id
      trackEvent({
        category: "Audio",
        action: "audio_stream_started",
        label: station.name,
        metadata: {
          stationId: station.id,
          streamUrl: station.streamUrl,
          timestamp: new Date().toISOString(),
        },
      })
    }
  }

  const handleWaiting = () => {
    if (!isPlayingRef.current) return
    setIsLoading(true)
  }

  const handleStalled = () => {
    if (!isPlayingRef.current || isOffline) return
    setIsLoading(true)

    if (stallTimeoutRef.current) clearTimeout(stallTimeoutRef.current)
    stallTimeoutRef.current = setTimeout(() => {
      if (!isPlayingRef.current) return
      reconnectAudio(currentStationRef.current)
    }, 8000)
  }

  const handleError = () => {
    const station = currentStationRef.current
    if (!station.streamUrl.trim()) {
      setIsLoading(false)
      setError(`${station.language ?? "This"} stream is currently unavailable.`)
      return
    }

    if (!isPlayingRef.current) {
      setIsLoading(false)
      return
    }

    if (isOffline) {
      setIsLoading(false)
      setError("You appear to be offline. Waiting for connection...")
      return
    }

    clearTimers()
    retryCountRef.current += 1

    if (retryCountRef.current > MAX_AUTO_RETRIES) {
      const exhaustedMessage = "Unable to connect right now. Tap Retry to reconnect."
      setIsLoading(false)
      setError(exhaustedMessage)
      trackAudioError(station.name, "Max reconnect attempts reached")
      return
    }

    const delay = Math.min(1000 * Math.pow(2, retryCountRef.current - 1), 16000)
    const message = `Connection interrupted. Reconnecting (${retryCountRef.current}/${MAX_AUTO_RETRIES})...`
    setError(message)
    setIsLoading(true)
    if (retryCountRef.current === 1) {
      trackAudioError(station.name, message)
    }

    retryTimeoutRef.current = setTimeout(() => {
      if (!isPlayingRef.current) return
      reconnectAudio(currentStationRef.current)
    }, delay)
  }

  const compactStationLabel = getCompactStationLabel(currentStation)
  const effectiveVolume = isMuted ? 0 : volume
  const statusLabel = error
    ? isOffline
      ? "Offline"
      : isLoading
        ? "Reconnecting"
        : "Error"
    : isPlaying
      ? isLoading
        ? "Connecting"
        : "On air"
      : hasStarted
        ? "Paused"
        : "Ready"

  const VolumeIcon = effectiveVolume === 0 ? VolumeX : effectiveVolume < 0.5 ? Volume1 : Volume2

  return (
    <>
      {/* Single persistent audio element keeps playback alive across route changes. */}
      <audio
        ref={audioRef}
        src={currentStation.streamUrl || undefined}
        preload="none"
        playsInline
        onLoadStart={handleLoadStart}
        onCanPlay={handleCanPlay}
        onPlaying={handlePlaying}
        onWaiting={handleWaiting}
        onStalled={handleStalled}
        onError={handleError}
        onPause={handleElementPause}
        onPlay={handleElementPlay}
        aria-hidden
      />

      <aside
        aria-label="Radio Nyra live audio player"
        className="audio-player-slide-up fixed bottom-[calc(3.5rem+env(safe-area-inset-bottom,0px))] left-0 right-0 z-40 md:bottom-0 md:z-50"
      >
        <div className="relative border-t border-border/90 bg-background/95 shadow-[0_-10px_40px_rgba(0,0,0,0.14)] backdrop-blur-xl">
          {/* Live indicator rail */}
          <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-primary/10">
            <div
              className={cn(
                "h-full transition-all duration-300",
                error && !isLoading
                  ? "w-full bg-destructive"
                  : isPlaying && !isLoading
                    ? "w-full animate-pulse bg-primary"
                    : isLoading
                      ? "w-1/2 animate-pulse bg-amber-400"
                      : "w-0 bg-primary",
              )}
            />
          </div>

          <div className={cn("mx-auto max-w-7xl px-3 sm:px-6", isCollapsed ? "py-1.5" : "py-2.5")}>
            <div className="flex items-center gap-2.5 sm:gap-4">
              {/* Artwork + metadata + status */}
              <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                <div
                  className={cn(
                    "relative shrink-0 overflow-hidden rounded-xl border border-border bg-muted shadow-sm",
                    isCollapsed ? "h-8 w-8" : "h-11 w-11",
                  )}
                >
                  <img
                    src={metadata.artwork}
                    alt={metadata.title ? `${metadata.title} - ${currentStation.name}` : `${currentStation.name} artwork`}
                    width={44}
                    height={44}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/images/radio-nyra-logo.jpg"
                    }}
                  />
                  {isLoading && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/55" aria-hidden>
                      <Loader2 className="h-4 w-4 animate-spin text-white" />
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider",
                        error
                          ? "bg-destructive/15 text-destructive"
                          : isPlaying && !isLoading
                            ? "bg-primary/15 text-primary"
                            : isLoading
                              ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                              : "bg-muted text-muted-foreground",
                      )}
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          error
                            ? "bg-destructive"
                            : isPlaying && !isLoading
                              ? "animate-pulse bg-primary"
                              : isLoading
                                ? "animate-pulse bg-amber-500"
                                : "bg-muted-foreground/60",
                        )}
                      />
                      {statusLabel}
                    </span>
                    <span className="truncate text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground sm:text-[11px]">
                      <span className="sm:hidden">{compactStationLabel}</span>
                      <span className="hidden sm:inline">{currentStation.name}</span>
                    </span>
                  </div>

                  <p
                    className={cn(
                      "mt-0.5 truncate font-semibold leading-tight text-foreground",
                      isCollapsed ? "text-[11px]" : "text-xs sm:text-sm",
                    )}
                    role="status"
                    aria-live="polite"
                  >
                    {error ? (
                      <span className="inline-flex items-center gap-1 text-destructive">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
                        <span className="truncate">{error}</span>
                      </span>
                    ) : isPlaying && isLoading ? (
                      <span className="text-muted-foreground">Connecting to {compactStationLabel}...</span>
                    ) : (
                      metadata.title
                    )}
                  </p>

                  {!isCollapsed && metadata.listeners > 0 && !error ? (
                    <p className="mt-0.5 hidden items-center gap-1 text-[10px] font-semibold text-muted-foreground sm:flex">
                      <Users className="h-3 w-3" aria-hidden />
                      {metadata.listeners} listening
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Transport controls */}
              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
                {error && !isOffline && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={retryStream}
                    className="h-9 rounded-full border-destructive/40 px-3 text-[11px] font-bold text-destructive hover:bg-destructive hover:text-white"
                    aria-label="Retry live stream connection"
                  >
                    <RotateCcw className="h-3.5 w-3.5 sm:mr-1.5" aria-hidden />
                    <span className="hidden sm:inline">Retry</span>
                  </Button>
                )}

                {/* Desktop volume control with accessible slider */}
                <div className={cn("hidden items-center gap-1.5 md:flex", isCollapsed && "md:hidden")}>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 rounded-full text-foreground hover:bg-muted"
                    onClick={toggleMute}
                    aria-label={effectiveVolume === 0 ? "Unmute audio" : "Mute audio"}
                    aria-pressed={effectiveVolume === 0}
                  >
                    <VolumeIcon className={cn("h-4 w-4", effectiveVolume === 0 && "text-destructive")} aria-hidden />
                  </Button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={effectiveVolume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Volume"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(effectiveVolume * 100)}
                    className="h-1.5 w-20 cursor-pointer appearance-none rounded-full bg-muted accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                {/* Primary Play / Pause button */}
                <Button
                  type="button"
                  onClick={togglePlay}
                  size="icon"
                  className={cn(
                    "shrink-0 cursor-pointer rounded-full bg-primary text-primary-foreground shadow-md shadow-primary/25 transition-transform hover:scale-105 hover:bg-primary/90 active:scale-95",
                    isCollapsed ? "h-9 w-9" : "h-11 w-11",
                  )}
                  aria-label={
                    isPlaying
                      ? `Pause ${currentStation.name}`
                      : `Play ${currentStation.name}`
                  }
                  aria-pressed={isPlaying}
                >
                  {isLoading && isPlaying ? (
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                  ) : isPlaying ? (
                    <Pause className="h-5 w-5 fill-current" aria-hidden />
                  ) : (
                    <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden />
                  )}
                </Button>
              </div>

              {/* Station switcher + collapse toggle */}
              <div className="flex shrink-0 items-center gap-1">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        "h-9 rounded-full border-border bg-card font-bold tracking-wide transition-colors hover:border-primary hover:text-primary",
                        isCollapsed ? "hidden px-3 text-[11px] sm:inline-flex" : "px-3 text-[11px] sm:px-3.5 sm:text-xs",
                      )}
                      aria-label={`Switch station (current: ${currentStation.name})`}
                    >
                      <Radio className="mr-1.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                      <span className="max-w-[92px] truncate sm:max-w-[140px]">{compactStationLabel}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="custom-scrollbar max-h-[70vh] w-80 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border-border p-2 shadow-xl"
                  >
                    <p className="px-3 pb-2 pt-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted-foreground">
                      Choose live station
                    </p>
                    {stations.map((station, index) => {
                      const isActive = currentStation.id === station.id
                      const isTelugu = station.language === "Telugu"
                      return (
                        <Fragment key={station.id}>
                          {index === 2 && (
                            <div className="my-1.5 border-t border-border/60" />
                          )}
                          <DropdownMenuItem
                            onClick={() => playStation(station.id)}
                            aria-current={isActive ? "true" : undefined}
                            className={cn(
                              "mb-1 flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold last:mb-0",
                              isActive
                                ? "bg-primary text-primary-foreground focus:bg-primary focus:text-primary-foreground"
                                : "text-foreground hover:bg-muted focus:bg-muted",
                            )}
                          >
                            <span
                              className={cn(
                                "shrink-0 rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider",
                                isActive
                                  ? "bg-white/20 text-white"
                                  : isTelugu
                                    ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                                    : "bg-primary/10 text-primary",
                              )}
                            >
                              {station.language ?? "Live"}
                            </span>
                            <span className="min-w-0 flex-1 truncate">
                              {station.name}
                            </span>
                            {isActive && <Check className="h-4 w-4 shrink-0" aria-hidden />}
                          </DropdownMenuItem>
                        </Fragment>
                      )
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsCollapsed((value) => !value)}
                  className="h-9 w-9 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                  aria-label={isCollapsed ? "Expand radio player" : "Collapse radio player"}
                  aria-expanded={!isCollapsed}
                >
                  {isCollapsed ? <ChevronUp className="h-4 w-4" aria-hidden /> : <ChevronDown className="h-4 w-4" aria-hidden />}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
