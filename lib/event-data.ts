import { RADIO_EVENTS } from "@/lib/radio-content"

export type UpcomingEvent = {
  title: string
  date: string
  time: string
  location: string
  venue: string
  type: string
  image: string
  imageAspect: "portrait" | "landscape" | "flyer"
  link: string
  startDate: string
  endDate?: string
  organizer?: string
  attendanceMode?: string
  doorsOpen?: string
  price: string
  description: string
  cta: string
}

export type PastEvent = {
  id: number
  title: string
  image: string
  date: string
}

const EVENT_TIME_ZONE = "America/New_York"

function getDateKey(date: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: EVENT_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date)
}

function addDays(date: Date, days: number) {
  const nextDate = new Date(date)
  nextDate.setDate(nextDate.getDate() + days)
  return nextDate
}

export function getEventTimingLabel(startDate: string, now = new Date()) {
  const eventDate = new Date(startDate)
  const eventDateKey = getDateKey(eventDate)
  const todayKey = getDateKey(now)
  const tomorrowKey = getDateKey(addDays(now, 1))

  if (eventDateKey === todayKey) return "Today"
  if (eventDateKey === tomorrowKey) return "Tomorrow"
  return "Upcoming"
}

export const upcomingEvents: UpcomingEvent[] = RADIO_EVENTS.map((event) => ({
  title: event.title,
  date: event.date,
  time: event.time,
  location: event.location,
  venue: event.venue,
  type: event.type,
  image: event.image,
  imageAspect: event.imageAspect === "landscape" ? "landscape" : event.imageAspect === "flyer" ? "flyer" : "portrait",
  link: event.url,
  startDate: event.startDate,
  endDate: event.endDate,
  organizer: event.organizer,
  attendanceMode: event.attendanceMode,
  doorsOpen: event.doors,
  price: event.offer,
  description: event.description,
  cta: event.cta,
}))

export const pastEvents: PastEvent[] = [
  {
    id: 0,
    title: "UniverSoul Circus",
    image: "/images/universoul-circus.jpg",
    date: "November 15, 2026",
  },
  {
    id: 1,
    title: "Rhythm & Raas Garba Night",
    image: "/images/events/rhythm-raas-garba-2026.png",
    date: "October 2, 2026",
  },
  {
    id: 2,
    title: "IAFV Garba Dandiya Night",
    image: "/images/events/iafv-garba-dandiya-night-2026.png",
    date: "September 2026",
  },
  {
    id: 3,
    title: "Ganesh Chaturthi Utsav",
    image: "/images/ganesh-chaturthi.jpg",
    date: "September 2026",
  },
  {
    id: 4,
    title: "Bhajan Clubbing - Janmashtami Special",
    image: "/images/events/bhajan-clubbing-janmashtami-2026.png",
    date: "August 2026",
  },
  {
    id: 5,
    title: "Zain Zohaib Qawwali Show",
    image: "/zain-zohaib-qawwali-show.webp",
    date: "2025",
  },
  {
    id: 6,
    title: "Hooky Holiday Showcase Event",
    image: "/hooky-holiday-showcase-event.webp",
    date: "2025",
  },
  {
    id: 7,
    title: "AR Rahman Concert",
    image: "/ar-rahman-concert.webp",
    date: "2025",
  },
]
