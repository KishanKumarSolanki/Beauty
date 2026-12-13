import { useEffect, useState } from 'react'

const testimonials = [
  { text: "I didn't think I could do it, but the final result is so beautiful.", source: 'Anonymous student', isQuote: true },
  { text: "I can't believe I created this look.", source: 'Anonymous student', isQuote: true },
  { text: 'A student who felt nervous at first gained confidence after seeing her final work.', source: 'Anonymous student story', isQuote: false },
  { text: 'A complete fresher created a Maharashtrian bridal look for her final exam.', source: 'Anonymous student story', isQuote: false },
  { text: 'A student went from having no confidence to feeling proud of her final work.', source: 'Anonymous student story', isQuote: false },
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [])

  const visibleTestimonials = [0, 1, 2].map(
    (offset) => testimonials[(activeIndex + offset) % testimonials.length]
  )

  return (
    <section
      className="relative isolate border-t border-[#f1d5ca] bg-[radial-gradient(ellipse_at_12%_10%,rgba(248,216,230,0.55)_0%,transparent_45%),#fdf1f6] px-4 py-14 sm:px-6 sm:py-16 lg:px-[max(48px,calc((100vw-1168px)/2))] lg:py-[88px]"
      id="testimonials"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[28px] border border-[#e8c99f]/70 sm:inset-4"
      />

      <div className="relative z-10 mx-auto mb-8 max-w-[760px] text-center sm:mb-10">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d9b44a] bg-[#58082f] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#fff7df] uppercase shadow-[0_4px_12px_rgba(75,8,43,0.16)] sm:px-4 sm:py-2 sm:text-xs">
          <span className="h-2 w-2 rounded-full bg-[#d9b44a]" aria-hidden="true" />
          Student Testimonials
        </p>
        <h2 className="m-0 font-['Playfair_Display',Georgia,serif] text-[30px] leading-[1.15] font-bold tracking-[-0.015em] text-[#4b082b] sm:text-[40px] lg:text-[46px]">
          Stories from our <span className="text-[#a9135d]">students</span>
        </h2>
        <span
          aria-hidden="true"
          className="mx-auto mt-3.5 block h-0.5 w-16 rounded-full bg-[#d9b44a]"
        />
      </div>

      <div
        className="relative z-10 mx-auto grid max-w-[1168px] grid-cols-1 gap-[18px] lg:grid-cols-3"
        aria-roledescription="carousel"
        aria-label="Student testimonials"
        aria-live="polite"
      >
        {visibleTestimonials.map((testimonial, index) => (
          <article
            key={`${activeIndex}-${index}`}
            className={`min-h-[230px] flex-col items-center justify-center rounded-[24px] border border-[#d9b44a] bg-gradient-to-br from-[#fffdfb] to-[#fff5f8] px-6 py-7 text-center shadow-[0_12px_32px_#770b4310] outline-1 -outline-offset-8 outline-[#f6d9e5] transition-opacity duration-500 sm:min-h-[250px] ${
              index > 0 ? 'hidden lg:flex' : 'flex'
            }`}
          >
            {testimonial.isQuote && (
              <span
                className="h-[37px] font-['Playfair_Display',Georgia,serif] text-[66px] leading-none text-[#b81469]"
                aria-hidden="true"
              >
                “
              </span>
            )}
            <p className="mt-[15px] mb-[18px] font-['Playfair_Display',Georgia,serif] text-[clamp(19px,2vw,25px)] leading-[1.45] text-[#4b082b]">
              {testimonial.text}
            </p>
            <p className="m-0 text-[13px] font-bold tracking-[0.09em] text-[#9b1259] uppercase">
              {testimonial.source}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
