"use client"

import { useEffect, useState } from "react"
import { ExternalLink } from "lucide-react"

interface PressItem {
  title: string
  source: string
  url: string
  image?: string
  date?: string
  cta?: string
  imageFit?: "cover" | "contain"
}

const LOGO_URL = "/freaks-only-logo.jpg"

const PRESS_ITEMS: PressItem[] = [
  {
    title: "20 Singles + 26 Albums = My 2026 in Music",
    source: "Spin or Skip Podcast",
    url: "https://spinorskippodcast.substack.com/p/3f890e88-1d89-43f3-859f-0cbab049133f",
    image: "https://substack-post-media.s3.amazonaws.com/public/images/7cc949ca-b4ea-45ad-a4ad-5ee5ddeb4cf5_3318x1770.jpeg",
    date: "December 2026",
  },
  {
    title: "Travis Holcombe Is Still Championing Music Discovery Beyond the Algorithm",
    source: "Billboard",
    url: "https://www.billboard.com/music/music-news/travis-holcombe-freaks-only-radio-kcrw-dj-music-discovery-1236373511/",
    image: "https://www.billboard.com/wp-content/uploads/2026/11/Billboard_Travis-Holcombe_2026.jpeg?w=942&h=628&crop=1",
    date: "November 2026",
  },
  {
    title: "FREAKS ONLY Eskimo Selects (2014-2026)",
    source: "Bandcamp",
    url: "https://eskimorecordings.bandcamp.com/album/freaks-only-eskimo-selects-2014-2026",
    image: "https://f4.bcbits.com/img/a3790661534_5.jpg",
    date: "August 2026",
    cta: "LISTEN",
    imageFit: "contain",
  },
  {
    title: "In Conversation: Travis Holcombe presents Freaks Only FM",
    source: "In Sheep's Clothing",
    url: "https://insheepsclothinghifi.com/travis-holcombe-freaks-only/",
    image: "https://insheepsclothinghifi.com/wordpress/wp-content/uploads/2026/06/travis-1200x630.jpg",
    date: "June 2026",
  },
  {
    title: "Freaks Only at The Lot Radio",
    source: "The Lot Radio",
    url: "https://www.youtube.com/watch?v=9VqmIjo9m_g",
  },
]

export function PressSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold tracking-wider uppercase text-foreground">
        Outside Transmissions
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {PRESS_ITEMS.map((item, index) => (
          <a
            key={index}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group block w-[85vw] sm:w-[45vw] lg:w-[400px] flex-shrink-0 rounded-lg border border-border bg-card overflow-hidden transition-all duration-500 hover:border-foreground/50 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <div className="aspect-video bg-accent/50 overflow-hidden">
              <img
                src={item.image || LOGO_URL}
                alt={item.title}
                className={`w-full h-full ${
                  item.imageFit === "contain" ? "object-contain" : "object-cover"
                } group-hover:scale-105 transition-transform duration-500`}
              />
            </div>
            <div className="p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="uppercase tracking-wider">{item.source}</span>
                {item.date && (
                  <>
                    <span>·</span>
                    <span>{item.date}</span>
                  </>
                )}
              </div>
              <h3 className="font-semibold text-sm leading-tight text-foreground group-hover:text-foreground/80 transition-colors">
                {item.title}
              </h3>
              <div className="flex items-center gap-1 text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                <span className="uppercase tracking-wider">{item.cta || "READ"}</span>
                <ExternalLink className="w-3 h-3" />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
