import { ShowcaseHeader } from './ShowcaseUI'

const benefitItems = [
  { text: 'Free Practice Material Provided in Class', note: 'Except hairstyle kit and brush kit' },
  { text: 'Free Business Management Session', note: 'Pricing, client handling & studio setup' },
  { text: 'International Diploma Certificate & Trophy', note: 'Awarded upon course completion' },
  { text: 'T-Shirt and Books Will Be Provided', note: 'Official academy study kit' },
  { text: 'Personal Attention to Each & Every Student', note: 'Guided mentorship in every session' },
  { text: 'Daily Hands-On Practice', note: 'Build confidence with real practice' },
  { text: 'Portfolio Shoot', note: 'Professional final look showcase' },
]

const benefitPhotos = [
  { src: '/images/benefit-1.jpg', alt: 'Professional makeup brushes and practice products kit' },
  { src: '/images/benefit-2.jpg', alt: 'Beauty business management and career growth session' },
  { src: '/images/benefit-3.jpg', alt: 'Hands-on bridal lip and eye makeup practice' },
]

export function OtherBenefitsSection() {
  return (
    <section
      className="relative isolate border-t border-[#f1d5ca] bg-[radial-gradient(ellipse_at_88%_12%,rgba(249,232,216,0.75)_0%,transparent_45%),radial-gradient(ellipse_at_10%_85%,rgba(248,216,230,0.55)_0%,transparent_42%),linear-gradient(180deg,#fff9fb_0%,#fff6f8_100%)] px-3.5 py-12 sm:px-6 sm:py-16 lg:py-20"
      id="other-benefits"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[28px] border border-[#e8c99f]/70 sm:inset-4"
      />

      <div className="relative z-10 mx-auto max-w-[1120px]">
        <ShowcaseHeader
          eyebrow="Academy Advantage"
          title="Other"
          accent="Benefits"
          subtitle="Everything designed to turn your training into real-world confidence and a thriving beauty career."
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
          {benefitItems.map((item, index) => (
            <article
              key={item.text}
              className={`flex items-start gap-3.5 rounded-[18px] border border-[#e8c99f] bg-gradient-to-br from-[#fffdfb] to-[#fdf1f6] p-4 shadow-[0_8px_22px_rgba(119,11,67,0.06)] sm:rounded-[22px] sm:p-5 ${
                index === benefitItems.length - 1 ? 'sm:col-span-2' : ''
              }`}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[12px] border border-[#d9b44a] bg-[#58082f] font-['Playfair_Display',Georgia,serif] text-sm font-bold text-[#f7e6ad] sm:h-10 sm:w-10">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="mb-1 font-['Playfair_Display',Georgia,serif] text-[16.5px] leading-snug font-bold text-[#4b082b] sm:text-[18px]">
                  {item.text}
                </h3>
                <p className="m-0 text-[13px] leading-relaxed text-[#5b3045] sm:text-[13.5px]">
                  {item.note}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:grid-cols-3 sm:gap-4">
          {benefitPhotos.map((photo, index) => (
            <div
              key={photo.src}
              className={`group overflow-hidden rounded-[16px] border border-[#e8c99f] bg-white shadow-[0_10px_24px_rgba(119,11,67,0.1)] sm:rounded-[22px] ${
                index === 2 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                  index === 2 ? 'aspect-[16/9] sm:aspect-[4/3]' : 'aspect-[4/3]'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
