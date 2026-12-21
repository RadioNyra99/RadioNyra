"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react"
import { STATIONS, Station } from "@/lib/stations"
import { trackAudioPause, trackAudioPlay, trackListenLive } from "@/lib/analytics"

export interface AudioMetadata {
  title: string
  artwork: string
  listeners: number
}

interface AudioContextType {
  isPlaying: boolean
  currentStation: Station
  volume: number
  isMuted: boolean
  isLoading: boolean
  error: string | null
  retryTrigger: number
  togglePlay: () => void
  play: () => void
  pause: () => void
  retryStream: () => void
  toggleMute: () => void
  setVolume: (volume: number) => void
  playStation: (stationId: string) => void
  setIsLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  metadata: AudioMetadata
}

const DEFAULT_ARTWORK = "/images/radio-nyra-logo.jpg"

const AudioContext = createContext<AudioContextType | undefined>(undefined)

function getFallbackMetadata(station: Station): AudioMetadata {
  return {
    title: `${station.name} Live`,
    artwork: DEFAULT_ARTWORK,
    listeners: 0,
  }
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStation, setCurrentStation] = useState<Station>(STATIONS.Hindi)
  const [volume, setVolumeState] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [retryTrigger, setRetryTrigger] = useState(0)
  const [metadata, setMetadata] = useState<AudioMetadata>(() => getFallbackMetadata(STATIONS.Hindi))

  const playStation = useCallback(
    (stationId: string) => {
      const station = Object.values(STATIONS).find((s) => s.id === stationId)
      if (!station) return

      if (!station.streamUrl.trim()) {
        setCurrentStation(station)
        setIsPlaying(false)
        setIsLoading(false)
        setError(`${station.language ?? "This"} stream is currently unavailable.`)
        return
      }

      setError(null)
      trackListenLive(station.name, station.language ?? "Unknown")
      trackAudioPlay(station.name)

      if (currentStation.id !== station.id) {
        setIsLoading(true)
        setCurrentStation(station)
        setIsPlaying(true)
      } else {
        setIsLoading(true)
        setIsPlaying(true)
        setRetryTrigger((count) => count + 1)
      }
    },
    [currentStation.id],
  )

  const togglePlay = useCallback(() => {
    if (!isPlaying && !currentStation.streamUrl.trim()) {
      setIsLoading(false)
      setError(`${currentStation.language ?? "This"} stream is currently unavailable.`)
      return
    }

    setIsPlaying((prev) => {
      const next = !prev
      if (next) {
        setError(null)
        setIsLoading(true)
        trackAudioPlay(currentStation.name)
      } else {
        setIsLoading(false)
        setError(null)
        trackAudioPause(currentStation.name)
      }
      return next
    })
  }, [currentStation, isPlaying])

  /**
   * Idempotent start. Safe to call from several places in the same tick
   * without flipping playback back off again.
   */
  const play = useCallback(() => {
    if (!currentStation.streamUrl.trim()) {
      setIsLoading(false)
      setError(`${currentStation.language ?? "This"} stream is currently unavailable.`)
      return
    }
    setError(null)
    setIsPlaying((prev) => {
      if (!prev) {
        setIsLoading(true)
        trackAudioPlay(currentStation.name)
      }
      return true
    })
  }, [currentStation])

  /**
   * Idempotent stop. Safe to call from OS media actions or the element's
   * own pause event without flipping playback back on again.
   */
  const pause = useCallback(() => {
    setIsLoading(false)
    setIsPlaying((prev) => {
      if (prev) trackAudioPause(currentStation.name)
      return false
    })
  }, [currentStation.name])

  /**
   * Manual stream recovery trigger used by the player's Retry button.
   */
  const retryStream = useCallback(() => {
    if (!currentStation.streamUrl.trim()) {
      setIsLoading(false)
      setError(`${currentStation.language ?? "This"} stream is currently unavailable.`)
      return
    }
    setError(null)
    setIsLoading(true)
    setIsPlaying(true)
    setRetryTrigger((count) => count + 1)
  }, [currentStation])

  const toggleMute = useCallback(() => setIsMuted((prev) => !prev), [])

  const setVolume = useCallback((val: number) => {
    const v = Math.max(0, Math.min(1, Number.isFinite(val) ? val : 1))
    setVolumeState(v)
    if (v > 0) setIsMuted(false)
  }, [])

  // Metadata polling with AbortController so rapid station switches never race.
  useEffect(() => {
    const controller = new AbortController()
    let active = true

    setMetadata(getFallbackMetadata(currentStation))

    const fetchMetadata = async () => {
      if (!currentStation.statusUrl || currentStation.statusUrl.includes("placeholder")) {
        if (active) setMetadata(getFallbackMetadata(currentStation))
        return
      }

      try {
        const response = await fetch(currentStation.statusUrl, {
          signal: controller.signal,
          cache: "no-store",
        })
        if (!response.ok) throw new Error(`Metadata HTTP ${response.status}`)
        const data = await response.json()

        if (!active) return

        const trackTitle = data?.current_track?.title?.trim()
        const trackArtwork =
          data?.current_track?.artwork_url_large ||
          data?.current_track?.artwork_url ||
          DEFAULT_ARTWORK
        const listenerCount = Number(data?.listeners ?? data?.current_listeners ?? 0)

        setMetadata({
          title: trackTitle || `${currentStation.name} Live`,
          artwork: trackArtwork,
          listeners: Number.isFinite(listenerCount) ? listenerCount : 0,
        })
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return
        if (!active) return
        setMetadata((prev) => ({
          title: prev.title || `${currentStation.name} Live`,
          artwork: prev.artwork || DEFAULT_ARTWORK,
          listeners: prev.listeners || 0,
        }))
      }
    }

    fetchMetadata()
    const interval = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return
      fetchMetadata()
    }, 45000)

    const handleVisibilityChange = () => {
      if (typeof document !== "undefined" && !document.hidden) {
        fetchMetadata()
      }
    }
    document.addEventListener("visibilitychange", handleVisibilityChange)

    return () => {
      active = false
      controller.abort()
      clearInterval(interval)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
    }
  }, [currentStation])

  return (
    <AudioContext.Provider
      value={{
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
      }}
    >
      {children}
    </AudioContext.Provider>
  )
}

export function useAudio() {
  const context = useContext(AudioContext)
  if (context === undefined) {
    throw new Error("useAudio must be used within an AudioProvider")
  }
  return context
}
