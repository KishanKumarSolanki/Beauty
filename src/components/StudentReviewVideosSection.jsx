import { InstagramReelCarousel } from './InstagramReelCarousel'

const studentReviewVideos = [
  { type: 'reel', id: 'Df8_YYzM8ZW' },
  { type: 'reel', id: 'Df8_tlKsm9D' },
  { type: 'reel', id: 'Df6otgKBwFb' },
  { type: 'reel', id: 'Dfw01TzxO-M' },
  { type: 'reel', id: 'DdimmBcsz29' },
  { type: 'reel', id: 'DdgJojXMdce' },
  { type: 'reel', id: 'DdYT3LrI0xL' },
  { type: 'reel', id: 'DazzBRmoctD' },
  { type: 'reel', id: 'DY2IO0XozUx' },
  { type: 'reel', id: 'DY2NCJ3oIu-' },
  { type: 'reel', id: 'DdgKdb7sgs3' },
]

export function StudentReviewVideosSection() {
  return (
    <InstagramReelCarousel
      id="student-reviews"
      eyebrow="Real Student Stories"
      title="Student"
      accent="Reviews"
      subtitle="Hear directly from our academy graduates sharing their learning experience and transformation."
      items={studentReviewVideos}
      itemLabelPrefix="Student Review"
      ariaLabel="Student video reviews"
      tone="light"
    />
  )
}
