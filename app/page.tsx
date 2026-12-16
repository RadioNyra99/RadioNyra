import type { Metadata } from "next"
import { HomeView } from "@/components/home-view"

export const metadata: Metadata = {
  title: "Raleigh-Durham Hindi & Telugu Radio | Radio Nyra",
  description:
    "Listen to Hindi and Telugu radio live in Raleigh-Durham, NC. Radio Nyra brings Bollywood music, local Indian community news, events, shows, and podcasts to the Triangle.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.radionyra.com/",
    siteName: "Radio Nyra",
    title: "Raleigh-Durham Hindi & Telugu Radio | Radio Nyra",
    description:
      "Listen to Hindi and Telugu radio live in Raleigh-Durham, NC. Radio Nyra brings Bollywood music, local Indian community news, events, shows, and podcasts to the Triangle.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Radio Nyra — Hindi and Telugu Radio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Raleigh-Durham Hindi & Telugu Radio | Radio Nyra",
    description:
      "Live Hindi and Telugu radio, Bollywood music, local news, and community events in Raleigh-Durham and the Triangle.",
    images: ["/og-image.png"],
  },
}

export default function HomePage() {
  const homepageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.radionyra.com/#webpage",
    url: "https://www.radionyra.com/",
    name: "Raleigh-Durham Hindi & Telugu Radio | Radio Nyra",
    isPartOf: { "@id": "https://www.radionyra.com/#website" },
    about: { "@id": "https://www.radionyra.com/#organization" },
    mainEntity: { "@id": "https://www.radionyra.com/#station" },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageSchema) }}
      />
      <HomeView />
    </>
  )
}
