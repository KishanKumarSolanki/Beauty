const STUDIO_MAP_LINK = 'https://share.google/W8pjRgHf3sLLSBxbS'
const STUDIO_MAP_EMBED_URL =
  'https://maps.google.com/maps?q=Pragati+makeup+studio+Makeup+%26+Hair+Academy,+BSEL+Tech+Park,+Vashi,+Navi+Mumbai+400703&t=&z=16&ie=UTF8&iwloc=&output=embed'

export function BookYourSeatSection() {
  return (
    <section
      className="relative isolate border-t border-[#f1d5ca] bg-[radial-gradient(ellipse_at_88%_12%,rgba(249,232,216,0.75)_0%,transparent_45%),radial-gradient(ellipse_at_10%_85%,rgba(248,216,230,0.55)_0%,transparent_42%),linear-gradient(180deg,#fff9fb_0%,#fff6f8_100%)] px-3.5 py-12 sm:px-6 sm:py-16 lg:py-20"
      id="book-seat"
    >
      <div className="relative z-10 mx-auto max-w-[1120px]">
        <div className="mb-6 overflow-hidden rounded-[24px] border-[1.5px] border-[#d9b44a] bg-white p-2 shadow-[0_16px_38px_rgba(75,8,43,0.12)] sm:mb-8 sm:rounded-[28px] sm:p-3">
          <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-1 pb-2.5 sm:px-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#d9b44a]" aria-hidden="true" />
              <p className="m-0 text-[12px] font-bold tracking-[0.1em] text-[#58082f] uppercase sm:text-[13px]">
                Visit Our Studio
              </p>
            </div>
            <a
              href={STUDIO_MAP_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e8c99f] bg-[#fdf1f6] px-3 py-1 text-[12px] font-bold text-[#770b43] no-underline transition-colors hover:bg-[#58082f] hover:text-[#fff7df] sm:text-[13px]"
            >
              <span>Open in Google Maps</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <iframe
            src={STUDIO_MAP_EMBED_URL}
            title="Pragati makeup studio Makeup & Hair Academy location map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[260px] w-full rounded-[16px] border-0 bg-[#fdf1f6] sm:h-[340px] sm:rounded-[20px]"
          />
        </div>

        <div className="grid grid-cols-1 items-center gap-5 rounded-[26px] border-[1.5px] border-[#d9b44a] bg-gradient-to-br from-[#770b43] to-[#4c072b] p-5 text-center shadow-[0_20px_44px_rgba(75,8,43,0.22)] sm:rounded-[30px] sm:p-8 lg:grid-cols-12 lg:gap-7 lg:text-left">
          <div className="lg:col-span-6">
            <p className="mb-1.5 leading-none">
              <span className="mr-1.5 font-['Great_Vibes','Playfair_Display',Georgia,serif] text-[44px] font-normal text-[#f7e6ad] sm:text-[58px]">
                Thank
              </span>
              <span className="font-['DM_Sans',Arial,sans-serif] text-[22px] font-bold tracking-[0.06em] text-[#fff9fb] sm:text-[30px]">
                YOU!
              </span>
            </p>
            <h2 className="m-0 mb-2.5 font-['Playfair_Display',Georgia,serif] text-[26px] leading-tight font-bold text-[#fff9fb] sm:text-[34px]">
              Book Your Seat
            </h2>
            <p className="m-0 text-[14.5px] leading-relaxed text-[#f6d9e5] sm:text-[15.5px]">
              Limited seats per batch at our Vashi, Navi Mumbai studio. Reach out directly on call, WhatsApp or Instagram.
            </p>
            <div className="mt-4 inline-flex items-start gap-2.5 rounded-[16px] border border-[#d9b44a]/45 bg-white/10 px-4 py-3 text-left text-[#fff9fb] sm:mt-5">
              <svg className="mt-0.5 h-5 w-5 shrink-0 text-[#f7e6ad]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <div>
                <p className="m-0 mb-0.5 text-[11px] font-bold tracking-[0.1em] text-[#f7e6ad] uppercase">
                  Studio Address
                </p>
                <p className="m-0 text-[13.5px] leading-snug text-[#fff9fb] sm:text-[14.5px]">
                  102, A Wing, BSEL Tech Park, Sector 30A, near Vashi Railway Station, Vashi, Navi Mumbai 400703
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[20px] border border-[#d9b44a] bg-[#fff9fb] p-4 shadow-[0_12px_28px_rgba(53,19,36,0.18)] sm:rounded-[24px] sm:p-6 lg:col-span-6">
            <p className="mb-3 text-center text-[11.5px] font-bold tracking-[0.12em] text-[#9b1259] uppercase">
              Contact Us
            </p>
            <div className="grid gap-2.5">
              <a
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#b31363] to-[#720b43] px-4 text-[13.5px] font-bold text-white no-underline shadow-[0_8px_18px_rgba(119,11,67,0.2)] transition-transform duration-150 hover:-translate-y-0.5 sm:text-[14.5px]"
                href="https://wa.me/918104726039"
              >
                <svg className="h-[19px] w-[19px] shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.59 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.42ZM12.09 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.85 9.85 0 0 1-1.52-5.25c0-5.46 4.45-9.91 9.91-9.91 2.64 0 5.13 1.03 7 2.9a9.85 9.85 0 0 1 2.9 7.01c0 5.46-4.45 9.91-9.91 9.91Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.8-1.5-1.78-1.68-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.23 5.14 4.53.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.09 1.77-.73 2.02-1.43.25-.7.25-1.3.18-1.43-.08-.12-.28-.2-.58-.35Z" />
                </svg>
                <span>WhatsApp +91 81047 26039</span>
              </a>
              <a
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full border-[1.5px] border-[#770b43] bg-white px-4 text-[13.5px] font-bold text-[#4b082b] no-underline transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#fff5f8] sm:text-[14.5px]"
                href="tel:+918104726039"
              >
                <svg className="h-[19px] w-[19px] shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.56 3.58.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.19 2.46.56 3.58a1 1 0 0 1-.25 1.01l-2.19 2.2Z" />
                </svg>
                <span>Call +91 81047 26039</span>
              </a>
              <a
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full border border-[#e8c99f] bg-[#fdf1f6] px-4 text-[13.5px] font-bold text-[#4b082b] no-underline transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#fbe6ef] sm:text-[14.5px]"
                href="https://www.instagram.com/pragati_makeup_studio/"
                target="_blank"
                rel="noreferrer"
              >
                <svg className="h-[19px] w-[19px] shrink-0 text-[#770b43]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" />
                </svg>
                <span>@pragati_makeup_studio</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
