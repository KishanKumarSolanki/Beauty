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

const topicPhotos = [
  { src: '/images/topic-1.jpg', alt: 'Social media marketing workspace on laptop', tag: 'Social Media' },
  { src: '/images/topic-2.jpg', alt: 'Makeup artist applying makeup on model in class', tag: 'Makeup Demo' },
  { src: '/images/topic-3.jpg', alt: 'Studio photography and portfolio shoot setup', tag: 'Portfolio Shoot' },
  { src: '/images/topic-4.jpg', alt: 'Hands-on bridal hairstyling practice', tag: 'Hairstyling' },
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

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
          <ol className="m-0 grid list-none grid-cols-2 gap-2.5 p-0 sm:gap-3 lg:col-span-7">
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

          <div className="flex rounded-[24px] border border-[#e8c99f] bg-gradient-to-br from-[#fdf1f6] to-[#fff8fb] p-3 shadow-[0_14px_34px_rgba(119,11,67,0.08)] sm:rounded-[28px] sm:p-3.5 lg:col-span-5">
            <div className="grid w-full grid-cols-2 gap-2 sm:gap-2.5">
              {topicPhotos.map((photo) => (
                <figure
                  key={photo.src}
                  className="group relative m-0 overflow-hidden rounded-[14px] border border-[#f1d5ca] sm:rounded-[18px]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="aspect-[16/11] h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <figcaption className="absolute bottom-2 left-2 rounded-full bg-[#4b082b]/85 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#fff7df] backdrop-blur-xs sm:text-[11px]">
                    {photo.tag}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
