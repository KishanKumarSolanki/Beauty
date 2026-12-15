/**
 * Shared Tailwind UI primitives for the landing-page diploma and syllabus sections.
 */
export function ShowcaseHeader({ eyebrow, title, accent = null, subtitle = null }) {
  return (
    <div className="mx-auto mb-7 max-w-[720px] text-center sm:mb-10">
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d9b44a] bg-[#58082f] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#fff7df] uppercase shadow-[0_4px_12px_rgba(75,8,43,0.16)] sm:px-4 sm:py-2 sm:text-xs">
        <span className="h-2 w-2 rounded-full bg-[#d9b44a]" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="m-0 font-['Playfair_Display',Georgia,serif] text-[30px] leading-[1.14] font-bold tracking-[-0.015em] text-[#4b082b] sm:text-[40px] lg:text-[44px]">
        {title}
        {accent && (
          <>
            {' '}
            <span className="text-[#a9135d]">{accent}</span>
          </>
        )}
      </h2>
      <span
        aria-hidden="true"
        className="mx-auto mt-3.5 block h-0.5 w-16 rounded-full bg-[#d9b44a]"
      />
      {subtitle && (
        <p className="mx-auto mt-4 mb-0 max-w-[580px] text-[14.5px] leading-relaxed text-[#5b3045] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export function SyllabusModuleCard({
  badge,
  title,
  items,
  variant = 'light',
  twoColumns = false,
  pillItems = false,
  className = '',
}) {
  const cardTone =
    variant === 'featured'
      ? 'border-[1.5px] border-[#d9b44a] bg-gradient-to-br from-[#770b43] to-[#4c072b] text-[#fff9fb] shadow-[0_16px_34px_rgba(75,8,43,0.2)]'
      : variant === 'blush'
        ? 'border border-[#e8c99f] bg-gradient-to-br from-[#fffdfb] to-[#fdf1f6] shadow-[0_10px_28px_rgba(119,11,67,0.06)]'
        : 'border border-[#e8c99f] bg-[#fff9fb] shadow-[0_10px_28px_rgba(119,11,67,0.06)]'

  const headBorder = variant === 'featured' ? 'border-white/20' : 'border-[#f1d5ca]'
  const badgeTone =
    variant === 'featured'
      ? 'bg-[#d9b44a] text-[#351324] border-[#d9b44a]'
      : 'bg-[#58082f] text-[#f7e6ad] border-[#d9b44a]'
  const headingTone = variant === 'featured' ? 'text-[#fff9fb]' : 'text-[#4b082b]'

  return (
    <article className={`rounded-[22px] p-4 sm:rounded-[26px] sm:p-6 ${cardTone} ${className}`}>
      <div className={`mb-3.5 flex items-center gap-3 border-b pb-3 sm:mb-4 sm:pb-3.5 ${headBorder}`}>
        {badge && (
          <span
            className={`grid h-8 min-w-8 shrink-0 place-items-center rounded-[10px] border px-2 font-['Playfair_Display',Georgia,serif] text-[13px] font-bold sm:h-9 sm:min-w-9 sm:text-sm ${badgeTone}`}
          >
            {badge}
          </span>
        )}
        <h3
          className={`m-0 font-['Playfair_Display',Georgia,serif] text-[18px] leading-snug font-bold sm:text-[22px] ${headingTone}`}
        >
          {title}
        </h3>
      </div>

      {pillItems ? (
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {items.map((item) => (
            <li
              key={item}
              className={
                variant === 'featured'
                  ? 'rounded-full border border-[#d9b44a]/60 bg-white/15 px-3 py-1.5 text-[12.5px] font-semibold text-[#fff7df] sm:px-3.5 sm:text-[13.5px]'
                  : 'rounded-full border border-[#e8c99f] bg-[#fff9fb] px-3 py-1.5 text-[12px] font-semibold text-[#4b082b] shadow-[0_2px_8px_rgba(119,11,67,0.05)] sm:px-3.5 sm:text-[13px]'
              }
            >
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <ul
          className={`m-0 grid list-none p-0 ${
            twoColumns
              ? 'grid-cols-2 gap-x-2.5 gap-y-2 sm:gap-x-4 sm:gap-y-2.5'
              : 'grid-cols-1 gap-2 sm:gap-2.5'
          }`}
        >
          {items.map((item) => (
            <li
              key={item}
              className={`relative pl-3.5 text-[12px] leading-snug font-medium sm:pl-4.5 sm:text-[14.5px] ${
                variant === 'featured' ? 'text-[#fdf1f6]' : 'text-[#4a1f34]'
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute top-[0.48em] left-0 h-1.5 w-1.5 rounded-full bg-[#d9b44a] ring-2 ring-[#fdf1f6] sm:h-[7px] sm:w-[7px]"
              />
              {item}
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
