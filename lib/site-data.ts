import {
  Building2,
  Car,
  Globe,
  Headphones,
  Home,
  Linkedin,
  Send,
  Smartphone,
} from "lucide-react"

export const CONTACT_INFO = {
  phone: "+1 (919) 294-4800",
  phoneHref: "tel:+19192944800",
  businessPhone: "+1 (919) 999-8595",
  businessPhoneHref: "tel:+19199998595",
  email: "info@radionyra.com",
  emailHref: "mailto:info@radionyra.com",
  website: "https://www.radionyra.com",
  businessInquiryHref: "/advertise#inquiry",
  whatsappHref: "https://wa.me/19192944800",
  address: {
    street: "4819 Emperor Blvd Suite 400",
    city: "Raleigh–Durham",
    state: "NC",
    zip: "",
    full: "4819 Emperor Blvd Suite 400, Durham, NC 27703",
  },
  mapEmbedUrl: "",
}

export const SOCIAL_LINKS = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/radionyrausa" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/radionyrausa" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@RadioNyraUSA" },
  { id: "spotify", label: "Spotify", href: "/podcasts" },
  { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@radionyrausa" },
  { id: "x", label: "X", href: "https://x.com/Radionyrausa" },
  { id: "whatsapp", label: "WhatsApp", href: CONTACT_INFO.whatsappHref },
] as const

export const PODCAST_LINKS = [
  { label: "Leaders & Legends", href: "https://open.spotify.com/show/6RB3auN2JuhCIrQohROU4N" },
  { label: "RadioNyra Originals", href: "https://open.spotify.com/show/4XdGtrhNMlYmt9GLu47X8r" },
] as const

export type SocialPlatform = (typeof SOCIAL_LINKS)[number]["id"]

export const ADDITIONAL_SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com/company/radionyrausa", icon: Linkedin },
  { label: "Telegram", href: "https://t.me/radionyra", icon: Send },
]

export const LISTENING_PLATFORMS = [
  { label: "Car", copy: "HD Radio and mobile audio for every commute.", icon: Car },
  { label: "Office", copy: "Workday listening for teams and small businesses.", icon: Building2 },
  { label: "Website", copy: "One-click live streaming from radionyra.com.", icon: Globe },
  { label: "Mobile", copy: "iOS and Android apps for listeners on the move.", icon: Smartphone },
  { label: "Alexa", copy: "Voice-assisted listening at home.", icon: Home },
  { label: "Smart Devices", copy: "Connected speakers, headphones, and app-enabled devices.", icon: Headphones },
]
