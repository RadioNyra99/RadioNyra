"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Clock3, Maximize2, MessageCircle, Music2, Play, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CONTACT_INFO, SOCIAL_LINKS } from "@/lib/site-data"
import { SocialBrandIcon } from "@/components/social-brand-icon"
import { showAudioPlayer } from "@/lib/audio-player-utils"

const POSTER_IMAGE = "/images/request-your-favorite-song.jpg"
const FEATURED_SOCIAL_IDS = new Set(["facebook", "youtube", "instagram"])

export function SongRequestBanner() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const socialChannels = SOCIAL_LINKS.filter((item) => FEATURED_SOCIAL_IDS.has(item.id))

  useEffect(() => {
    if (!isLightboxOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsLightboxOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isLightboxOpen])

  return (
    <>
      <article
        className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
        aria-label="Request your favorite song on Radio Nyra"
      >
        <div className="grid flex-1 items-stretch sm:grid-cols-[.9fr_1.1fr]">
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            className="group relative flex h-[22rem] w-full items-center justify-center overflow-hidden bg-[#0b1631] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-auto sm:min-h-80"
            aria-label="Enlarge Request Your Favorite Song poster"
          >
            <img
              src={POSTER_IMAGE}
              alt="Request Your Favorite Song from 9 AM to 10 AM on Radio Nyra"
              className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-white shadow">
              <Clock3 className="h-3.5 w-3.5" aria-hidden /> 9 AM – 10 AM
            </span>
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-bold text-white opacity-90 backdrop-blur-sm transition-opacity group-hover:opacity-100">
              <Maximize2 className="h-3 w-3" aria-hidden /> View flyer
            </span>
          </button>

          <div className="flex flex-col justify-center p-6 sm:p-7">
            <p className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.18em] text-primary">
              <Music2 className="h-3.5 w-3.5" aria-hidden /> Listener Song Request
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-foreground">
              Request Your Favorite Song
            </h2>
            <p className="mt-2 text-xs font-semibold text-muted-foreground sm:text-sm">
              Music · Message · Together — Daily 9 AM – 10 AM on Radio Nyra
            </p>

            <ol className="mt-4 space-y-2 text-xs text-muted-foreground sm:text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-extrabold text-primary">
                  1
                </span>
                <span>
                  Fill out our online{" "}
                  <Link href="/listener-voice" className="font-bold text-foreground underline decoration-primary/50 underline-offset-4 hover:text-primary">
                    song request form
                  </Link>
                  .
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-extrabold text-primary">
                  2
                </span>
                <span className="flex flex-wrap items-center gap-1.5">
                  <span>Send via social media:</span>
                  <span className="inline-flex items-center gap-1">
                    {socialChannels.map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Send a song request on ${social.label}`}
                        title={social.label}
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background transition-colors hover:border-primary/50"
                      >
                        <SocialBrandIcon platform={social.id} className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-extrabold text-primary">
                  3
                </span>
                <span>
                  Or{" "}
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-foreground underline decoration-emerald-500/60 underline-offset-4 hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    WhatsApp us
                  </a>{" "}
                  your favorite song.
                </span>
              </li>
            </ol>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Button asChild className="h-10 rounded-full px-4 text-xs font-bold sm:text-sm">
                <Link href="/listener-voice">
                  Request a song <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-10 rounded-full px-4 text-xs font-bold sm:text-sm">
                <a href={CONTACT_INFO.whatsappHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-1.5 h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  WhatsApp
                </a>
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => showAudioPlayer()}
                className="h-10 rounded-full px-3 text-xs font-bold sm:text-sm"
              >
                <Play className="mr-1.5 h-3.5 w-3.5 fill-current text-primary" />
                Listen Live
              </Button>
            </div>
          </div>
        </div>
      </article>

      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Request Your Favorite Song poster"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Close flyer preview"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={POSTER_IMAGE}
            alt="Request Your Favorite Song from 9 AM to 10 AM on Radio Nyra"
            className="max-h-[90vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </>
  )
}
