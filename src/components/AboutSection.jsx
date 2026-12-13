export function AboutSection() {
  return (
    <section
      className="relative isolate grid grid-cols-1 items-center gap-8 border-t border-[#f1d5ca] bg-[#fdf1f6] px-5 py-16 sm:grid-cols-[0.9fr_1fr] sm:gap-9 sm:px-6 sm:py-[76px] lg:gap-[68px] lg:px-[max(48px,calc((100vw-1168px)/2))] lg:py-[88px]"
      id="about"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 border border-[#e8c99f] lg:inset-x-[max(14px,calc((100vw-1270px)/2))]"
      />
      <div className="relative z-10 rounded-[24px] border border-[#e8c99f] bg-[#fff9f4] p-[9px]">
        <img
          className="block h-auto w-full rounded-[16px] object-contain"
          src="/founder-pragati.webp"
          alt="Pragati, founder of Pragati Makeup Studio"
        />
      </div>
      <div className="relative z-10 max-w-[520px]">
        <p className="mt-0 mb-4 text-[14px] font-bold tracking-[0.1em] text-[#9b1259] uppercase">
          About the Academy
        </p>
        <h2 className="mt-0 mb-6 font-['Playfair_Display',Georgia,serif] text-[35px] leading-[1.17] font-medium tracking-[-0.025em] text-[#351324] sm:text-[clamp(34px,4vw,48px)]">
          Learn, practise and build your beauty career.
        </h2>
        <p className="mt-0 mb-[15px] text-[17px] leading-[1.75] text-[#5b3045]">
          Pragati Makeup Studio is a professional makeup academy dedicated to training aspiring makeup artists and helping them build successful careers in the beauty industry.
        </p>
        <p className="mt-0 mb-[15px] text-[17px] leading-[1.75] text-[#5b3045]">
          We provide professional makeup education with practical training, personal guidance, real-model practice and industry-focused learning.
        </p>
        <p className="mt-0 mb-[15px] text-[17px] leading-[1.75] text-[#5b3045]">
          Our goal is to develop skilled, confident and independent professional makeup artists.
        </p>
      </div>
    </section>
  )
}
