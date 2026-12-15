const diplomaHighlights = [
  { icon: 'calendar', label: 'Course Duration', value: '35 DAYS', note: 'Intensive hands-on batch' },
  { icon: 'clock', label: 'Monday to Saturday', value: '12PM To 5PM', note: 'Daily live studio training' },
]

const feeInstallments = [
  { label: 'Seat booking', amount: '₹5,000' },
  { label: '1st day of class', amount: '₹20,000' },
  { label: 'After 15 days', amount: '₹20,000' },
]

function DiplomaIcon({ type }) {
  if (type === 'calendar') {
    return (
      <svg className="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="4" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }
  if (type === 'pin') {
    return (
      <svg className="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    )
  }
  return (
    <svg className="h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function DiplomaCourseSection() {
  return (
    <section
      className="relative isolate border-t border-[#f1d5ca] bg-[radial-gradient(ellipse_at_15%_20%,#f8d8e6_0%,transparent_42%),radial-gradient(ellipse_at_85%_80%,#f9e8d8_0%,transparent_40%),linear-gradient(180deg,#fdf1f6_0%,#fff7fa_100%)] px-3.5 py-12 sm:px-6 sm:py-16 lg:py-20"
      id="diploma-details"
    >
      <div className="relative z-10 mx-auto max-w-[1120px]">
        <div className="rounded-[26px] border border-[#e8c99f] bg-gradient-to-br from-[#fffdfb] via-[#fff9fb] to-[#fdf1f6] p-4 shadow-[0_22px_50px_rgba(119,11,67,0.1)] sm:rounded-[32px] sm:p-8 lg:p-10">
          <div className="mb-5 text-center sm:mb-8">
            <p className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#d9b44a] bg-[#58082f] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#fff7df] uppercase shadow-[0_4px_12px_rgba(75,8,43,0.18)] sm:px-4 sm:py-2 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#d9b44a]" aria-hidden="true" />
              International Diploma Course In
            </p>
            <h2 className="m-0 font-['Playfair_Display',Georgia,serif] text-[26px] leading-[1.15] font-bold tracking-[-0.015em] text-[#4b082b] sm:text-[38px] lg:text-[44px]">
              Makeup, Hairstyle <span className="text-[#a9135d]">&amp; Saree Draping</span>
            </h2>
            <span
              aria-hidden="true"
              className="mx-auto mt-3.5 block h-0.5 w-16 rounded-full bg-[#d9b44a]"
            />
          </div>

          <div className="grid grid-cols-1 items-stretch gap-3.5 sm:gap-5 md:grid-cols-12">
            <article
              className="flex flex-col items-center justify-center gap-3 rounded-[22px] border-[1.5px] border-[#d9b44a] bg-gradient-to-br from-[#770b43] to-[#4c072b] p-5 text-center text-[#fff9fb] shadow-[0_16px_36px_rgba(75,8,43,0.22)] sm:rounded-[26px] sm:p-7 md:col-span-6"
              aria-label="Course fees 45,000 rupees, reduced from 60,000 rupees"
            >
              <span className="rounded-full border border-[#d9b44a]/60 bg-white/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.12em] text-[#f7e6ad] uppercase">
                Course Fees
              </span>

              <div className="flex flex-wrap items-baseline justify-center gap-x-3.5 gap-y-1">
                <del className="text-[21px] font-medium text-[#f6c4d8] decoration-[#d9b44a] decoration-[2.5px] sm:text-[26px]">
                  ₹60,000
                </del>
                <div className="inline-flex items-baseline gap-1.5">
                  <strong className="font-['Playfair_Display',Georgia,serif] text-[36px] leading-none font-bold text-white sm:text-[46px]">
                    ₹45,000
                  </strong>
                  <span className="text-sm font-semibold text-[#f7e6ad] sm:text-base">Only</span>
                </div>
              </div>

              <p className="m-0 inline-flex items-center gap-2 rounded-full border border-[#d9b44a]/65 bg-white/15 px-4 py-1.5 text-[12.5px] font-semibold tracking-wide text-[#fff7df] sm:text-[13.5px]">
                <span aria-hidden="true">✦</span> Two Installments Available
              </p>

              <div className="w-full max-w-[360px] rounded-[16px] border border-[#d9b44a]/45 bg-white/10 p-3 text-left sm:p-3.5">
                <ul className="m-0 grid list-none gap-2 p-0">
                  {feeInstallments.map((step) => (
                    <li
                      key={step.label}
                      className="flex items-center justify-between gap-3 border-b border-white/10 pb-1.5 text-[12.5px] last:border-b-0 last:pb-0 sm:text-[13.5px]"
                    >
                      <span className="text-[#f6d9e5]">{step.label}</span>
                      <strong className="shrink-0 font-bold text-[#f7e6ad]">{step.amount}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <div className="grid gap-3 sm:gap-4 md:col-span-6">
              {diplomaHighlights.map((item) => (
                <article
                  key={item.label}
                  className="flex items-center gap-3.5 rounded-[20px] border border-[#e8c99f] bg-gradient-to-br from-[#fffdfb] to-[#fdf1f6] p-4 shadow-[0_8px_22px_rgba(119,11,67,0.06)] sm:gap-4 sm:rounded-[22px] sm:p-5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] border border-[#d9b44a] bg-[#58082f] text-[#f7e6ad] sm:h-12 sm:w-12 sm:rounded-2xl">
                    <DiplomaIcon type={item.icon} />
                  </span>
                  <div>
                    <p className="mb-0.5 text-[11px] font-bold tracking-[0.1em] text-[#9b1259] uppercase sm:text-xs">
                      {item.label}
                    </p>
                    <p className="mb-0.5 font-['Playfair_Display',Georgia,serif] text-[20px] leading-tight font-bold text-[#4b082b] sm:text-2xl">
                      {item.value}
                    </p>
                    <p className="m-0 text-[12.5px] text-[#5b3045] sm:text-[13.5px]">{item.note}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <article className="mt-3.5 flex items-start gap-3.5 rounded-[20px] border border-[#e8c99f] bg-gradient-to-br from-[#fffdfb] to-[#fdf1f6] p-4 shadow-[0_8px_22px_rgba(119,11,67,0.06)] sm:mt-5 sm:items-center sm:gap-4 sm:rounded-[22px] sm:p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] border border-[#d9b44a] bg-[#58082f] text-[#f7e6ad] sm:h-12 sm:w-12 sm:rounded-2xl">
              <DiplomaIcon type="pin" />
            </span>
            <div>
              <p className="mb-0.5 text-[11px] font-bold tracking-[0.1em] text-[#9b1259] uppercase sm:text-xs">
                Studio Address
              </p>
              <p className="m-0 font-['Playfair_Display',Georgia,serif] text-[15.5px] leading-snug font-bold text-[#4b082b] sm:text-[18px]">
                102, A Wing, BSEL Tech Park, Sector 30A, near Vashi Railway Station, Vashi, Navi Mumbai 400703
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
