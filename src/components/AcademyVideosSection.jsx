import { InstagramReelCarousel } from './InstagramReelCarousel'

const academyVideos = [
  { type: 'reel', id: 'Dg2sB2qsUCh' },
  { type: 'reel', id: 'DgP6HXnoCIr' },
  { type: 'reel', id: 'DgKP5YXRwAi' },
  { type: 'reel', id: 'DewmuGDoiqS' },
  { type: 'reel', id: 'Derg_BooRuL' },
  { type: 'reel', id: 'DdBXY10zmWx' },
  { type: 'reel', id: 'DgpZyBWM1BE' },
  { type: 'reel', id: 'DgO-DJQo7Rf' },
  { type: 'reel', id: 'Df8_tlKsm9D' },
]

export function AcademyVideosSection() {
  return (
    <InstagramReelCarousel
      id="academy-videos"
      eyebrow="Inside Our Academy"
      title="Academy"
      accent="Videos"
      subtitle="See live classroom sessions, hands-on training and behind-the-scenes moments at Pragati Makeup Studio."
      items={academyVideos}
      itemLabelPrefix="Academy Video"
      ariaLabel="Academy training videos"
      tone="light"
    />
  )
}
