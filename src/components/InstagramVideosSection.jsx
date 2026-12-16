import { useCallback, useEffect, useRef, useState } from 'react'

const instagramVideos = [
  { type: 'reel', id: 'DflYsmwMMhA' },
  { type: 'reel', id: 'DfmqAdgRlCQ' },
  { type: 'reel', id: 'DLcp4yQoEnm' },
  { type: 'reel', id: 'Dg2sB2qsUCh' },
  { type: 'reel', id: 'Dgu5-lroiRu' },
  { type: 'reel', id: 'DgryyOtMxv_' },
  { type: 'reel', id: 'DgpZyBWM1BE' },
  { type: 'p', id: 'Dgkd04WCMPr' },
  { type: 'reel', id: 'DgRhIX9IbVK' },
  { type: 'reel', id: 'DgP6HXnoCIr' },
  { type: 'reel', id: 'DgO-DJQo7Rf' },
  { type: 'reel', id: 'Df_3rFbBFNu' },
  { type: 'reel', id: 'DgMxVKmMzt2' },
  { type: 'reel', id: 'DgMPUGTRufO' },
]

const INSTAGRAM_EMBED_SCRIPT_SRC = 'https://www.instagram.com/embed.js'

export function InstagramVideosSection() {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const processEmbeds = () => {
      window.instgrm?.Embeds?.process()
    }

    if (window.instgrm?.Embeds) {
      processEmbeds()
      return undefined
    }

    let script = document.querySelector(`script[src="${INSTAGRAM_EMBED_SCRIPT_SRC}"]`)
    if (!script) {
      script = document.createElement('script')
      script.src = INSTAGRAM_EMBED_SCRIPT_SRC
      script.async = true
      document.body.appendChild(script)
    }

    script.addEventListener('load', processEmbeds)
    return () => {
      script.removeEventListener('load', processEmbeds)
    }
  }, [])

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
        if (nextIndex >= instagramVideos.length || nextLeft > maxScroll + 8) {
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
      for (let i = instagramVideos.length - 1; i >= 0; i -= 1) {
        if (getScrollTargetForChild(track, i) <= maxScroll + 8) {
          lastVisibleStart = i
          break
        }
      }
      scrollToIndex(lastVisibleStart)
    },
    [activeIndex, getScrollTargetForChild, scrollToIndex]
  )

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

  useEffect(() => {
    if (isPaused) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setInterval(() => {
      const activeEl = document.activeElement
      if (activeEl?.tagName === 'IFRAME' && trackRef.current?.contains(activeEl)) {
        return
      }
      stepCarousel(1)
    }, 4000)

    return () => window.clearInterval(timer)
  }, [isPaused, stepCarousel])

  return (
    <section
      className="relative isolate border-t border-[#f1d5ca] bg-[radial-gradient(ellipse_at_88%_12%,rgba(249,232,216,0.75)_0%,transparent_45%),radial-gradient(ellipse_at_10%_85%,rgba(248,216,230,0.55)_0%,transparent_42%),linear-gradient(180deg,#fff9fb_0%,#fff6f8_100%)] px-2.5 py-12 sm:px-6 sm:py-16 lg:px-[max(48px,calc((100vw-1168px)/2))] lg:py-20"
      id="instagram-videos"
    >
      <div className="relative z-10 mx-auto mb-7 max-w-[760px] text-center sm:mb-9">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d9b44a] bg-[#58082f] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#fff7df] uppercase shadow-[0_4px_12px_rgba(75,8,43,0.16)] sm:px-4 sm:py-2 sm:text-xs">
          <span className="h-2 w-2 rounded-full bg-[#d9b44a]" aria-hidden="true" />
          Instagram Reels &amp; Videos
        </p>
        <h2 className="m-0 font-['Playfair_Display',Georgia,serif] text-[30px] leading-[1.15] font-bold tracking-[-0.015em] text-[#4b082b] sm:text-[40px] lg:text-[46px]">
          Instagram <span className="text-[#a9135d]">Videos</span>
        </h2>
        <span
          aria-hidden="true"
          className="mx-auto mt-3.5 block h-0.5 w-16 rounded-full bg-[#d9b44a]"
        />
        <p className="mx-auto mt-4 mb-0 max-w-[560px] text-[14.5px] leading-relaxed text-[#5b3045] sm:text-base">
          Watch bridal transformations, classroom demos and real student practice from our studio.
        </p>

        <a
          className="mt-5 inline-flex items-center justify-center gap-2.5 rounded-full border border-[#d9b44a] bg-gradient-to-r from-[#770b43] to-[#4c072b] px-5 py-2.5 text-[13.5px] font-bold text-[#fff9fb] no-underline shadow-[0_10px_24px_rgba(75,8,43,0.16)] transition-transform duration-150 hover:-translate-y-0.5 sm:text-[14.5px]"
          href="https://www.instagram.com/pragati_makeup_studio/"
          target="_blank"
          rel="noreferrer"
        >
          <svg className="h-[18px] w-[18px] shrink-0 text-[#f7e6ad]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" />
          </svg>
          <span>Follow @pragati_makeup_studio</span>
        </a>
      </div>

      <div
        className="relative z-10 mx-auto max-w-[1168px]"
        aria-roledescription="carousel"
        aria-label="Instagram studio videos"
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
          className="flex snap-x items-start gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {instagramVideos.map((item, index) => {
            const postUrl = `https://www.instagram.com/${item.type}/${item.id}/`
            return (
              <article
                key={item.id}
                className="flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-[20px] border-[1.5px] border-[#d9b44a] bg-white p-1.5 shadow-[0_12px_28px_rgba(75,8,43,0.12)] sm:p-2 md:w-[calc(50%-8px)] lg:w-[calc((100%-32px)/3)]"
              >
                <div className="min-h-[480px] w-full overflow-hidden rounded-[14px] bg-[#fdf1f6]">
                  <blockquote
                    className="instagram-media"
                    data-instgrm-permalink={`${postUrl}?utm_source=ig_embed`}
                    data-instgrm-version="14"
                    style={{
                      background: '#FFF',
                      border: 0,
                      borderRadius: '14px',
                      margin: 0,
                      width: '100%',
                      minWidth: '100%',
                      padding: 0,
                    }}
                  >
                    <a
                      href={postUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-[480px] items-center justify-center p-6 text-center text-[14px] font-semibold text-[#58082f] no-underline"
                    >
                      Loading Instagram Video {index + 1}...
                    </a>
                  </blockquote>
                </div>
                <a
                  href={postUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#e8c99f] bg-[#fdf1f6] px-3.5 py-2 text-[12.5px] font-bold text-[#4b082b] no-underline transition-colors hover:bg-[#58082f] hover:text-[#fff7df]"
                >
                  <span>Watch on Instagram</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </article>
            )
          })}
        </div>

        <div className="mt-4 flex items-center justify-center gap-2.5 sm:mt-5 sm:gap-3">
          <button
            type="button"
            onClick={() => stepCarousel(-1)}
            aria-label="Previous video"
            className="grid h-8.5 w-8.5 shrink-0 cursor-pointer place-items-center rounded-full border border-[#d9b44a] bg-white text-[#58082f] shadow-[0_4px_12px_rgba(75,8,43,0.1)] transition-colors hover:bg-[#58082f] hover:text-[#fff7df] sm:h-9 sm:w-9"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5" role="tablist" aria-label="Choose an Instagram video">
            {instagramVideos.map((item, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show video ${index + 1}`}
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
            aria-label="Next video"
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
