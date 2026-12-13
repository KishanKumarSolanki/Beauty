const courses = [
  'Basic to international diploma in makeup and hairstyle',
  'Diploma course in only makeup',
  'Diploma course in only hairstyles',
]

export function CoursesSection() {
  return (
    <section
      className="relative isolate border-t border-[#f1d5ca] bg-[#fff9fb] px-5 py-16 sm:px-6 sm:py-[76px] lg:px-[max(48px,calc((100vw-1168px)/2))] lg:py-[88px]"
      id="courses"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 border border-[#e8c99f] lg:inset-x-[max(14px,calc((100vw-1270px)/2))]"
      />
      <div className="relative z-10 mx-auto mb-8 max-w-[760px] text-center sm:mb-10">
        <p className="mt-0 mb-4 text-[14px] font-bold tracking-[0.1em] text-[#9b1259] uppercase">
          Our Diploma Courses
        </p>
        <h2 className="m-0 font-['Playfair_Display',Georgia,serif] text-[35px] leading-[1.17] font-medium tracking-[-0.025em] text-[#351324] sm:text-[clamp(34px,4vw,48px)]">
          Choose your course
        </h2>
        <span aria-hidden="true" className="mx-auto mt-[17px] block h-0.5 w-[66px] bg-[#d9b44a]" />
      </div>
      <div className="relative z-10 mx-auto grid max-w-[1168px] grid-cols-1 gap-5 lg:grid-cols-3">
        {courses.map((course, index) => (
          <article
            className="relative flex min-h-[190px] flex-col items-start rounded-[20px] border border-[#e8c99f] bg-gradient-to-br from-[#fffaf6] to-[#fdf1f6] px-7 pt-[30px] pb-[26px] outline-1 -outline-offset-6 outline-[#f6e8dc] lg:min-h-[260px]"
            key={course}
          >
            <span className="inline-grid h-[38px] w-[38px] place-items-center rounded-full border border-[#d9b44a] bg-[#770b43] font-['Playfair_Display',Georgia,serif] text-[18px] text-[#fff8ed]">
              0{index + 1}
            </span>
            <h3 className="mt-5 mb-6 font-['Playfair_Display',Georgia,serif] text-[23px] leading-[1.35] font-semibold text-[#4b082b]">
              {course}
            </h3>
            <a
              className="mt-auto text-[15px] font-bold text-[#770b43] underline decoration-1 underline-offset-4"
              href="https://wa.me/918104726039"
              aria-label={`Enquire about ${course}`}
            >
              Enquire on WhatsApp <span className="ml-[5px]" aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
      <div className="relative z-10 mx-auto mt-8 text-center">
        <a
          className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[30px] border border-[#d9b44a] bg-[#9b1259] px-6 text-[16px] font-bold text-white no-underline transition-colors hover:bg-[#4c072b]"
          href="/Pragati-Makeup-Studio-Course-Brochure.pdf"
          download="Pragati-Makeup-Studio-Course-Brochure.pdf"
        >
          Download Course Brochure (PDF)
        </a>
      </div>
    </section>
  )
}
