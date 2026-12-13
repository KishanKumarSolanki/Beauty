const brochurePages = [
  { src: '/images/brochure-1-founder-intro.webp', title: 'Meet the Founder', alt: 'Pragati Makeup Studio founder introduction brochure page' },
  { src: '/images/brochure-2-diploma-fees.webp', title: 'Diploma & Fees', alt: 'Diploma course details and fees brochure page' },
  { src: '/images/brochure-3-important-topics.webp', title: 'Important Topics', alt: 'Important course topics brochure page' },
  { src: '/images/brochure-4-makeup-syllabus-1.webp', title: 'Makeup Syllabus', alt: 'Makeup syllabus, first brochure page' },
  { src: '/images/brochure-5-makeup-syllabus-2.webp', title: 'Makeup Syllabus', alt: 'Makeup syllabus, second brochure page' },
  { src: '/images/brochure-6-hairstyle-syllabus.webp', title: 'Hairstyle Syllabus', alt: 'Hairstyle syllabus brochure page' },
  { src: '/images/brochure-7-other-benefits.webp', title: 'Other Benefits', alt: 'Additional course benefits brochure page' },
]

export function BrochureSection() {
  return (
    <section
      className="relative isolate border-t border-[#f1d5ca] bg-[#fff7f4] px-5 py-16 sm:px-6 sm:py-[76px] lg:px-[max(48px,calc((100vw-1168px)/2))] lg:py-[88px]"
      id="brochure"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 border border-[#e8c99f] lg:inset-x-[max(14px,calc((100vw-1270px)/2))]"
      />
      <div className="relative z-10 mx-auto mb-8 max-w-[760px] text-center sm:mb-10">
        <p className="mt-0 mb-4 text-[14px] font-bold tracking-[0.1em] text-[#9b1259] uppercase">
          Course Brochure
        </p>
        <h2 className="m-0 font-['Playfair_Display',Georgia,serif] text-[35px] leading-[1.17] font-medium tracking-[-0.025em] text-[#351324] sm:text-[clamp(34px,4vw,48px)]">
          Explore the course details
        </h2>
        <span aria-hidden="true" className="mx-auto mt-[17px] block h-0.5 w-[66px] bg-[#d9b44a]" />
        <p className="mx-auto mt-[18px] mb-0 text-[16px] leading-[1.6] text-[#5b3045]">
          Take a closer look at the syllabus, course benefits and academy information.
        </p>
      </div>
      <div className="relative z-10 mx-auto grid max-w-[1168px] grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-[18px] lg:grid-cols-4">
        {brochurePages.map((page, index) => (
          <a
            className="flex flex-col rounded-2xl border border-[#e8c99f] bg-gradient-to-br from-[#fffdfb] to-[#fdf1f6] p-1.5 text-[#4b082b] no-underline shadow-[0_8px_20px_#770b4310] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_26px_#770b4320] sm:p-[9px]"
            href={page.src}
            target="_blank"
            rel="noreferrer"
            key={page.src}
            aria-label={`Open brochure page: ${page.title}`}
          >
            <img
              className="aspect-[3/4] w-full rounded-xl border border-[#f1ded1] bg-[#f8e8de] object-contain"
              src={page.src}
              alt={page.alt}
              loading="lazy"
            />
            <span className="flex min-h-[44px] items-center gap-2.5 px-[5px] pt-2 pb-[1px] font-['Playfair_Display',Georgia,serif] text-[13px] font-semibold sm:text-[15px]">
              <span className="font-['DM_Sans',Arial,sans-serif] text-[11px] tracking-[0.12em] text-[#a9135d]">
                {String(index + 1).padStart(2, '0')}
              </span>
              {page.title}
            </span>
          </a>
        ))}
      </div>
      <div className="relative z-10 mx-auto mt-8 text-center">
        <a
          className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[30px] border border-[#d9b44a] bg-[#9b1259] px-6 text-[16px] font-bold text-white no-underline transition-colors hover:bg-[#4c072b]"
          href="/Pragati-Makeup-Studio-Course-Brochure.pdf"
          download="Pragati-Makeup-Studio-Course-Brochure.pdf"
        >
          Download Complete Brochure (PDF)
        </a>
      </div>
    </section>
  )
}
