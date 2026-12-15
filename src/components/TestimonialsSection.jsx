import { useCallback, useEffect, useRef, useState } from 'react'

const googleReviews = [
  {
    src: '/images/reviews/review-1-bhumika.png',
    alt: '5-star Google review by Bhumika Kamble praising Pragati Ma’am’s patient teaching and encouragement',
    width: 620,
    height: 304,
  },
  {
    src: '/images/reviews/review-2-akshata.png',
    alt: '5-star Google review by Akshata Lokhande sharing her learning experience and personal attention at Pragati Makeup Studio',
    width: 620,
    height: 592,
  },
  {
    src: '/images/reviews/review-3-aditee.png',
    alt: '5-star Google review by Aditee Tiwari recommending the 35-day course at Pragati Makeup Studio & Academy',
    width: 620,
    height: 550,
  },
  {
    src: '/images/reviews/review-4-sayali.png',
    alt: '5-star Google review by Sayali Gholap about learning makeup and hairstyling techniques',
    width: 620,
    height: 328,
  },
  {
    src: '/images/reviews/review-5-aishwarya.png',
    alt: '5-star Google review by Aishwarya Kulkarni appreciating Pragati Ma’am’s mentorship and support',
    width: 620,
    height: 388,
  },
  {
    src: '/images/reviews/review-6-nitu.png',
    alt: '5-star Google review by Nitu Yadav calling Pragati Makeup Studio the best academy for freshers',
    width: 620,
    height: 230,
  },
  {
    src: '/images/reviews/review-7-shubhangi.png',
    alt: '5-star Google review by Shubhangi Badgujar with her graduation certificate photo at Pragati Makeup Studio',
    width: 620,
    height: 394,
  },
  {
    src: '/images/reviews/review-8-sangeeta.png',
    alt: '5-star Google review by Sangeeta Vishwakarma praising Pragati Ma’am and her staff',
    width: 690,
    height: 188,
  },
  {
    src: '/images/reviews/review-9-meghna.png',
    alt: '5-star Google review by Meghna Kulaye sharing her certified masterclass experience',
    width: 690,
    height: 202,
  },
  {
    src: '/images/reviews/review-10-sayli.png',
    alt: '5-star Google review by Sayli Mohite highlighting hands-on practice and confidence building',
    width: 690,
    height: 184,
  },
  {
    src: '/images/reviews/review-11-poorva.png',
    alt: '5-star Google review by Poorva Pawar about achieving her dream and learning techniques',
    width: 690,
    height: 202,
  },
  {
    src: '/images/reviews/review-12-saleha.png',
    alt: '5-star Google review by Saleha appreciating the supportive faculty and professional training',
    width: 690,
    height: 184,
  },
  {
    src: '/images/reviews/review-13-shrushti.png',
    alt: '5-star Google review by Shrushti Darde praising personal attention in makeup and hairstyle classes',
    width: 690,
    height: 184,
  },
  {
    src: '/images/reviews/review-14-tejasvini.png',
    alt: '5-star Google review by Tejasvini Zalte sharing her great diploma experience',
    width: 690,
    height: 168,
  },
]

export function TestimonialsSection() {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const getScrollTargetForChild = useCallback((track, index) => {
    const child = track.children[index]
    if (!child) return 0
    const trackRect = track.getBoundingClientRect()
    const childRect = child.getBoundingClientRect()
    return Math.max(0, childRect.left - trackRect.left + track.scrollLeft)
  }, [])

  const scrollToIndex = useCallback(
    (index) => {
      const track = trackRef.current
      if (!track) return
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
      const target = Math.min(getScrollTargetForChild(track, index), maxScroll)
      track.scrollTo({ left: target, behavior: 'smooth' })
      setActiveIndex(index)
    },
    [getScrollTargetForChild]
  )

  const stepCarousel = useCallback(
    (direction) => {
      const track = trackRef.current
      if (!track) return
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)

      if (direction > 0) {
        const nextIndex = activeIndex + 1
        const nextLeft = getScrollTargetForChild(track, nextIndex)
        if (nextIndex >= googleReviews.length || nextLeft > maxScroll + 8) {
          scrollToIndex(0)
        } else {
          scrollToIndex(nextIndex)
        }
        return
      }

      if (activeIndex > 0) {
        scrollToIndex(activeIndex - 1)
        return
      }

      let lastVisibleStart = 0
      for (let i = googleReviews.length - 1; i >= 0; i -= 1) {
        if (getScrollTargetForChild(track, i) <= maxScroll + 8) {
          lastVisibleStart = i
          break
        }
      }
      scrollToIndex(lastVisibleStart)
    },
    [activeIndex, getScrollTargetForChild, scrollToIndex]
  )

  useEffect(() => {
    if (isPaused) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setInterval(() => {
      stepCarousel(1)
    }, 3500)

    return () => window.clearInterval(timer)
  }, [isPaused, stepCarousel])

  const handleTrackScroll = () => {
    const track = trackRef.current
    if (!track) return
    const trackLeft = track.getBoundingClientRect().left
    let closestIndex = 0
    let smallestDistance = Infinity

    Array.from(track.children).forEach((child, index) => {
      const distance = Math.abs(child.getBoundingClientRect().left - trackLeft)
      if (distance < smallestDistance) {
        smallestDistance = distance
        closestIndex = index
      }
    })

    setActiveIndex(closestIndex)
  }

  return (
    <section
      className="relative isolate border-t border-[#f1d5ca] bg-[radial-gradient(ellipse_at_12%_10%,rgba(248,216,230,0.55)_0%,transparent_45%),#fdf1f6] px-3.5 py-12 sm:px-6 sm:py-16 lg:px-[max(48px,calc((100vw-1168px)/2))] lg:py-20"
      id="testimonials"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[28px] border border-[#e8c99f]/70 sm:inset-4"
      />

      <div className="relative z-10 mx-auto mb-7 max-w-[760px] text-center sm:mb-9">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d9b44a] bg-[#58082f] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#fff7df] uppercase shadow-[0_4px_12px_rgba(75,8,43,0.16)] sm:px-4 sm:py-2 sm:text-xs">
          <span className="h-2 w-2 rounded-full bg-[#d9b44a]" aria-hidden="true" />
          Google Student Reviews
        </p>
        <h2 className="m-0 font-['Playfair_Display',Georgia,serif] text-[30px] leading-[1.15] font-bold tracking-[-0.015em] text-[#4b082b] sm:text-[40px] lg:text-[46px]">
          Stories from our <span className="text-[#a9135d]">students</span>
        </h2>
        <span
          aria-hidden="true"
          className="mx-auto mt-3.5 block h-0.5 w-16 rounded-full bg-[#d9b44a]"
        />

        <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#d9b44a] bg-gradient-to-r from-[#770b43] to-[#4c072b] px-4 py-2 text-[#fff9fb] shadow-[0_10px_24px_rgba(75,8,43,0.16)] sm:px-5">
          <span className="font-['Playfair_Display',Georgia,serif] text-[20px] leading-none font-bold text-white">
            4.9
          </span>
          <span className="text-[15px] tracking-wider text-[#f7c948]" aria-label="4.9 out of 5 stars">
            ★★★★★
          </span>
          <span className="text-[12.5px] font-semibold text-[#f7e6ad] sm:text-[13.5px]">
            74 Reviews on Google
          </span>
        </div>
      </div>

      <div
        className="relative z-10 mx-auto max-w-[1168px]"
        aria-roledescription="carousel"
        aria-label="Google student reviews"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {googleReviews.map((review) => (
            <figure
              key={review.src}
              className="m-0 flex h-[340px] w-full shrink-0 snap-start items-center justify-center overflow-hidden rounded-[18px] border-[1.5px] border-[#d9b44a] bg-[#22242a] p-2 shadow-[0_12px_28px_rgba(75,8,43,0.14)] sm:h-[370px] md:w-[calc(50%-8px)] lg:w-[calc((100%-32px)/3)]"
            >
              <img
                src={review.src}
                alt={review.alt}
                width={review.width}
                height={review.height}
                loading="lazy"
                className="max-h-full w-auto max-w-full rounded-[12px] object-contain"
              />
            </figure>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-center gap-2.5 sm:mt-5 sm:gap-3">
          <button
            type="button"
            onClick={() => stepCarousel(-1)}
            aria-label="Previous review"
            className="grid h-8.5 w-8.5 shrink-0 cursor-pointer place-items-center rounded-full border border-[#d9b44a] bg-white text-[#58082f] shadow-[0_4px_12px_rgba(75,8,43,0.1)] transition-colors hover:bg-[#58082f] hover:text-[#fff7df] sm:h-9 sm:w-9"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5" role="tablist" aria-label="Choose a review slide">
            {googleReviews.map((review, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={review.src}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show review ${index + 1}`}
                  onClick={() => scrollToIndex(index)}
                  className={`h-2 cursor-pointer rounded-full border-0 transition-all duration-200 sm:h-2.5 ${
                    isActive ? 'w-5 bg-[#770b43] sm:w-6' : 'w-2 bg-[#d9b44a]/60 hover:bg-[#a9135d]/70 sm:w-2.5'
                  }`}
                />
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => stepCarousel(1)}
            aria-label="Next review"
            className="grid h-8.5 w-8.5 shrink-0 cursor-pointer place-items-center rounded-full border border-[#d9b44a] bg-white text-[#58082f] shadow-[0_4px_12px_rgba(75,8,43,0.1)] transition-colors hover:bg-[#58082f] hover:text-[#fff7df] sm:h-9 sm:w-9"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
