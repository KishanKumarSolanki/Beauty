export function FloatingContact() {
  return (
    <div
      className="fixed right-3 bottom-3 z-20 flex flex-col items-end gap-2 sm:right-[18px] sm:bottom-[18px] sm:gap-2.5"
      aria-label="Quick contact"
    >
      <a
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#2463eb] text-white no-underline shadow-[0_5px_18px_#35132430] transition-transform hover:-translate-y-px hover:brightness-95 sm:h-[54px] sm:w-[54px]"
        href="tel:+918104726039"
        aria-label="Call Pragati Makeup Studio"
      >
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.56 3.58.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.19 2.46.56 3.58a1 1 0 0 1-.25 1.01l-2.19 2.2Z" />
        </svg>
      </a>
      <a
        className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 border-white bg-[#10bd73] text-white no-underline shadow-[0_5px_18px_#35132430] transition-transform hover:-translate-y-px hover:brightness-95 sm:h-[54px] sm:w-auto sm:min-w-[150px] sm:gap-2.5 sm:px-[17px]"
        href="https://wa.me/918104726039"
        aria-label="Chat with Pragati Makeup Studio on WhatsApp"
      >
        <svg className="h-6 w-6 shrink-0 fill-current sm:h-[22px] sm:w-[22px]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.59 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.42ZM12.09 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.85 9.85 0 0 1-1.52-5.25c0-5.46 4.45-9.91 9.91-9.91 2.64 0 5.13 1.03 7 2.9a9.85 9.85 0 0 1 2.9 7.01c0 5.46-4.45 9.91-9.91 9.91Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.8-1.5-1.78-1.68-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.23 5.14 4.53.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.09 1.77-.73 2.02-1.43.25-.7.25-1.3.18-1.43-.08-.12-.28-.2-.58-.35Z" />
        </svg>
        <span className="sr-only text-[14px] font-bold uppercase sm:not-sr-only">WhatsApp us</span>
      </a>
    </div>
  )
}
