import { InstagramReelCarousel } from './InstagramReelCarousel'

const viralVideos = [
  { type: 'reel', id: 'DLcp4yQoEnm', views: '77.4M' },
  { type: 'reel', id: 'DcRKt79I0CI', views: '64.7M' },
  { type: 'reel', id: 'DcgPzc0IZ5-', views: '56.3M' },
  { type: 'reel', id: 'DZt5_CfIDnf', views: '9.2M' },
  { type: 'reel', id: 'DgO-DJQo7Rf', views: '1.9M' },
  { type: 'reel', id: 'DfEowujR6fG', views: '2.1M' },
  { type: 'reel', id: 'DbNKLkHoNhZ', views: '3M' },
]

export function ViralVideosSection() {
  return (
    <InstagramReelCarousel
      id="viral-videos"
      eyebrow="Trending Studio Reels"
      title="Viral"
      accent="Videos"
      subtitle="Our most-loved bridal makeovers, student transformations and trending reels from Instagram."
      items={viralVideos}
      itemLabelPrefix="Viral Video"
      ariaLabel="Viral Instagram videos"
      tone="blush"
    />
  )
}
