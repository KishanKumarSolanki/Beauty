export function FooterSection() {
  return (
    <footer className="relative grid grid-cols-1 items-center gap-6 bg-[#4c072b] px-5 py-[34px] text-[#fff9fb] sm:grid-cols-[1fr_auto] sm:gap-5 sm:px-6 sm:py-9 lg:px-[max(48px,calc((100vw-1168px)/2))] lg:py-[42px]">
      <div className="flex items-center gap-3">
        <img className="h-[52px] w-[52px] object-contain" src="/pragati-logo.webp" alt="" />
        <div>
          <h2 className="m-0 mb-1 font-['Playfair_Display',Georgia,serif] text-[21px] font-medium tracking-normal">
            Pragati Makeup Studio
          </h2>
          <p className="m-0 text-[14px] text-[#f6c4d8]">Professional Makeup Academy</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-x-[22px] gap-y-3.5 sm:gap-6">
        <a className="text-[15px] text-inherit no-underline hover:text-[#b81469]" href="tel:+918104726039">
          81047 26039
        </a>
        <a className="text-[15px] text-inherit no-underline hover:text-[#b81469]" href="https://wa.me/918104726039">
          WhatsApp
        </a>
        <a
          className="text-[15px] text-inherit no-underline hover:text-[#b81469]"
          href="https://www.instagram.com/pragati_makeup_studio/"
        >
          @pragati_makeup_studio
        </a>
      </div>
      <p className="mt-1.5 mb-0 border-t border-[#9b1259] pt-5 text-[14px] text-[#f6c4d8] sm:col-span-full">
        102, A Wing, BSEL Tech Park, Sector 30A, near Vashi Railway Station, Vashi, Navi Mumbai 400703
      </p>
    </footer>
  )
}
