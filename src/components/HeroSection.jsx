export function HeroSection() {
  return (
    <section
      className="relative isolate mx-auto grid w-full grid-cols-1 items-center gap-[34px] bg-[radial-gradient(ellipse_at_52%_14%,#f8d8e6_0%,transparent_38%),radial-gradient(ellipse_at_5%_72%,#f9e8d8_0%,transparent_27%),linear-gradient(105deg,#fff9fa_0%,#fff7fa_54%,#fff8f3_100%)] px-5 pt-[38px] pb-[56px] text-center sm:grid-cols-[1fr_0.82fr] sm:gap-[30px] sm:px-6 sm:pt-12 sm:pb-16 sm:text-left lg:min-h-[660px] lg:grid-cols-[minmax(0,1fr)_minmax(320px,410px)] lg:gap-[clamp(38px,7vw,92px)] lg:px-[max(36px,calc((100vw-1060px)/2))] lg:py-12"
      id="home"
    >
      <div className="mx-auto max-w-[610px] sm:mx-0">
        <p className="mb-7 inline-flex items-center justify-center gap-3 rounded-full border-[1.5px] border-[#d9b44a] bg-[#58082f] px-6 py-3 text-[15px] font-bold tracking-[0.11em] text-[#fff7df] uppercase shadow-[0_6px_16px_#4b082b28] sm:justify-start sm:px-7 sm:py-3.5 sm:text-[17px] lg:text-[18px]">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#d9b44a] sm:h-3 sm:w-3" aria-hidden="true" />
          Pragati Makeup Studio
        </p>
        <h1 className="mx-auto mt-0 mb-5 max-w-[620px] font-['Playfair_Display',Georgia,serif] text-[43px] leading-[1.08] font-bold tracking-[0.005em] text-[#4b082b] uppercase sm:mx-0 lg:text-[clamp(43px,4.5vw,58px)]">
          Turn your passion for <span className="text-[#a9135d]">makeup</span> into a{' '}
          <span className="text-[#a9135d]">profession!</span>
        </h1>
        <p className="mx-auto mt-0 mb-7 max-w-[550px] font-['Playfair_Display',Georgia,serif] text-[18px] leading-[1.65] text-[#5b1637] sm:mx-0 sm:text-[20px]">
          Become a professional makeup artist with expert training and practical experience.
        </p>
        <div className="flex flex-nowrap justify-center gap-2.5 sm:flex-wrap sm:justify-start sm:gap-4">
          <a
            className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-[30px] bg-[linear-gradient(110deg,#b31363,#720b43)] px-4 text-[13.5px] font-bold whitespace-nowrap text-white no-underline shadow-[0_10px_22px_#770b4330] transition-colors hover:bg-[#4c072b] hover:bg-none sm:min-h-[54px] sm:gap-2.5 sm:px-[26px] sm:text-[16px]"
            href="https://wa.me/918104726039"
          >
            Enquire now <span aria-hidden="true">→</span>
          </a>
          <a
            className="inline-flex min-h-[46px] items-center justify-center rounded-[30px] border border-[#d9b44a] bg-white px-4 text-[13.5px] font-medium whitespace-nowrap text-[#780d45] no-underline transition-colors hover:bg-[#fff7e8] sm:min-h-[54px] sm:px-[26px] sm:text-[16px]"
            href="#diploma-details"
          >
            Explore our courses
          </a>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[390px] overflow-hidden rounded-[25px] border-2 border-[#e3bd50] bg-white p-2.5 shadow-[0_20px_42px_#770b4324] sm:mx-0 sm:max-w-[340px] sm:justify-self-end lg:max-w-[410px]">
        <div className="flex h-8 items-center justify-between gap-2 rounded-t-[15px] bg-gradient-to-r from-[#56082e] to-[#800c49] px-[13px] text-[11px] font-bold whitespace-nowrap text-white">
          <span>✧ &nbsp;35 Days International Diploma</span>
          <span>11 Jan 2027</span>
        </div>
        <img
          className="block aspect-[3/4] w-full rounded-b-[13px] object-cover object-top"
          src="/images/hero-batch-poster.webp"
          alt="35 Days International Diploma batch poster for Pragati Makeup Studio, Vashi Navi Mumbai"
        />
      </div>
    </section>
  )
}
