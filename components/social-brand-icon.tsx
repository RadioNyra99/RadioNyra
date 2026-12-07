import { useId } from "react"
import type { SocialPlatform } from "@/lib/site-data"

export function SocialBrandIcon({
  platform,
  className,
}: {
  platform: SocialPlatform
  className?: string
}) {
  const gradientId = `instagram-gradient-${useId().replace(/:/g, "")}`

  switch (platform) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={gradientId} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FEDA75" />
              <stop offset="0.35" stopColor="#FA7E1E" />
              <stop offset="0.65" stopColor="#D62976" />
              <stop offset="0.83" stopColor="#962FBF" />
              <stop offset="1" stopColor="#4F5BD5" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="22" height="22" rx="6" fill={`url(#${gradientId})`} />
          <rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4" fill="none" stroke="white" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3.25" fill="none" stroke="white" strokeWidth="1.8" />
          <circle cx="17.2" cy="6.9" r="1.15" fill="white" />
        </svg>
      )
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
          <circle cx="12" cy="12" r="12" fill="#0866FF" />
          <path d="M13.45 21v-8.18h2.75l.41-3.19h-3.16V7.6c0-.92.26-1.55 1.58-1.55h1.69V3.2c-.29-.04-1.29-.12-2.45-.12-2.42 0-4.08 1.48-4.08 4.2v2.35H7.45v3.19h2.74V21h3.26Z" fill="white" />
        </svg>
      )
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
          <rect x="1" y="4" width="22" height="16" rx="5" fill="#FF0000" />
          <path d="m10 8 6.5 4-6.5 4V8Z" fill="white" />
        </svg>
      )
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
          <rect x="1" y="1" width="22" height="22" rx="6" fill="#111111" />
          <path transform="translate(-0.45 0.25)" d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.1 1.75 4.18 1.12 1.1 2.7 1.6 4.24 1.76v4.03c-1.45-.05-2.91-.35-4.24-.98-.58-.26-1.12-.59-1.64-.95-.01 2.93.01 5.85-.02 8.77-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.57 3.17-5.9 3.21-1.43.08-2.85-.31-4.07-1.05-2.02-1.22-3.44-3.44-3.65-5.8-.03-.5-.04-1 .01-1.5.18-1.88 1.11-3.67 2.56-4.88 1.64-1.4 3.94-2.08 6.08-1.69.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.12 1.05-1.29 1.79-.14.57-.1 1.17.07 1.73.44 1.32 1.82 2.25 3.21 2.14.92-.01 1.82-.48 2.39-1.2.37-.49.6-1.07.63-1.68.02-2.57.01-5.15.02-7.72 0-1.89-.01-3.79.01-5.68Z" fill="#25F4EE" />
          <path transform="translate(0.45 -0.25)" d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.1 1.75 4.18 1.12 1.1 2.7 1.6 4.24 1.76v4.03c-1.45-.05-2.91-.35-4.24-.98-.58-.26-1.12-.59-1.64-.95-.01 2.93.01 5.85-.02 8.77-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.57 3.17-5.9 3.21-1.43.08-2.85-.31-4.07-1.05-2.02-1.22-3.44-3.44-3.65-5.8-.03-.5-.04-1 .01-1.5.18-1.88 1.11-3.67 2.56-4.88 1.64-1.4 3.94-2.08 6.08-1.69.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.12 1.05-1.29 1.79-.14.57-.1 1.17.07 1.73.44 1.32 1.82 2.25 3.21 2.14.92-.01 1.82-.48 2.39-1.2.37-.49.6-1.07.63-1.68.02-2.57.01-5.15.02-7.72 0-1.89-.01-3.79.01-5.68Z" fill="#FE2C55" />
          <path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.1 1.75 4.18 1.12 1.1 2.7 1.6 4.24 1.76v4.03c-1.45-.05-2.91-.35-4.24-.98-.58-.26-1.12-.59-1.64-.95-.01 2.93.01 5.85-.02 8.77-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.57 3.17-5.9 3.21-1.43.08-2.85-.31-4.07-1.05-2.02-1.22-3.44-3.44-3.65-5.8-.03-.5-.04-1 .01-1.5.18-1.88 1.11-3.67 2.56-4.88 1.64-1.4 3.94-2.08 6.08-1.69.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.12 1.05-1.29 1.79-.14.57-.1 1.17.07 1.73.44 1.32 1.82 2.25 3.21 2.14.92-.01 1.82-.48 2.39-1.2.37-.49.6-1.07.63-1.68.02-2.57.01-5.15.02-7.72 0-1.89-.01-3.79.01-5.68Z" fill="white" />
        </svg>
      )
    case "x":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
          <rect x="1" y="1" width="22" height="22" rx="6" fill="#000000" />
          <path d="M17.85 4h2.55l-5.57 6.36L21.38 20h-5.06l-3.97-5.19L7.8 20H5.24l5.96-6.81L5 4h5.19l3.59 4.72L17.85 4Zm-.9 14.49h1.41L9.5 5.42H7.99l8.96 13.07Z" fill="white" />
        </svg>
      )
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
          <path d="M12 1.25a10.75 10.75 0 0 0-9.14 16.4L1.5 22.5l4.98-1.3A10.75 10.75 0 1 0 12 1.25Z" fill="#25D366" />
          <path d="M8.02 6.2c-.23-.5-.48-.51-.7-.52h-.6c-.2 0-.52.08-.8.38-.28.3-1.05 1.02-1.05 2.48s1.08 2.88 1.22 3.08c.15.2 2.12 3.24 5.15 4.54.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.07-.13-.27-.2-.57-.35-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.95-2.22Z" fill="white" />
        </svg>
      )
    case "spotify":
      return <SpotifyBrandIcon className={className} />
  }
}

export function SpotifyBrandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="11" fill="#1ED760" />
      <path d="M5.25 9.15c4.55-1.34 9.6-.88 13.35 1.34" fill="none" stroke="#101010" strokeWidth="1.65" strokeLinecap="round" />
      <path d="M6.25 12.05c3.75-1.05 8.05-.64 11.05 1.2" fill="none" stroke="#101010" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7.15 14.85c2.95-.75 6.25-.38 8.6 1.05" fill="none" stroke="#101010" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}
