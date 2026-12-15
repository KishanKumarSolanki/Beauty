import { ShowcaseHeader } from './ShowcaseUI'

const importantTopics = [
  'Basic to International Makeups',
  'Basic to International Hairstyles',
  'Saree Draping',
  'Business Management',
  'Social Media Handling',
  'Marketing Techniques',
  'Videography',
  'Photography',
  'Video Editing Techniques',
  'Personality Development',
  'How to Target Customers',
  'And Many More',
]

export function ImportantTopicsSection() {
  return (
    <section
      className="relative isolate border-t border-[#f1d5ca] bg-[radial-gradient(ellipse_at_88%_12%,rgba(249,232,216,0.75)_0%,transparent_45%),radial-gradient(ellipse_at_10%_85%,rgba(248,216,230,0.6)_0%,transparent_42%),linear-gradient(180deg,#fff9fb_0%,#fff6f8_100%)] px-3.5 py-12 sm:px-6 sm:py-16 lg:py-20"
      id="important-topics"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[28px] border border-[#e8c99f]/70 sm:inset-4"
      />

      <div className="relative z-10 mx-auto max-w-[1120px]">
        <ShowcaseHeader
          eyebrow="All-Round Career Training"
          title="Important"
          accent="Topics"
          subtitle="Master complete artistry alongside social media, marketing, shoots and business skills."
        />

        <ol className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 lg:gap-3.5">
            {importantTopics.map((topic, index) => {
              const isLast = index === importantTopics.length - 1
              return (
                <li
                  key={topic}
                  className={`flex items-center gap-2.5 rounded-[16px] border p-2.5 transition-transform duration-200 hover:-translate-y-0.5 sm:gap-3 sm:rounded-[18px] sm:p-3.5 ${
                    isLast
                      ? 'border-[#d9b44a] bg-gradient-to-br from-[#770b43] to-[#4c072b] text-[#fff9fb] shadow-[0_10px_24px_rgba(75,8,43,0.18)]'
                      : 'border-[#f1d5ca] bg-gradient-to-br from-[#fffdfb] to-[#fdf1f6] text-[#351324] shadow-[0_6px_16px_rgba(119,11,67,0.05)] hover:border-[#d9b44a]'
                  }`}
                >
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-[9px] border font-['Playfair_Display',Georgia,serif] text-xs font-bold sm:h-8 sm:w-8 sm:rounded-[10px] sm:text-[13px] ${
                      isLast
                        ? 'border-[#d9b44a] bg-[#d9b44a] text-[#351324]'
                        : 'border-[#d9b44a]/60 bg-[#58082f] text-[#f7e6ad]'
                    }`}
                  >
                    {isLast ? '✦' : String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[12px] leading-snug font-semibold sm:text-[14px]">
                    {topic}
                  </span>
                </li>
              )
            })}
          </ol>
      </div>
    </section>
  )
}
