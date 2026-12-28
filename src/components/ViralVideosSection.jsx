import { InstagramReelCarousel } from './InstagramReelCarousel'

const viralVideos = [
  { type: 'reel', id: 'DLcp4yQoEnm' },
  { type: 'reel', id: 'DcRKt79I0CI' },
  { type: 'reel', id: 'DcgPzc0IZ5-' },
  { type: 'reel', id: 'DZt5_CfIDnf' },
  { type: 'reel', id: 'DgO-DJQo7Rf' },
  { type: 'reel', id: 'DfEowujR6fG' },
  { type: 'reel', id: 'DbNKLkHoNhZ' },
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
