import { ShowcaseHeader, SyllabusModuleCard } from './ShowcaseUI'

const hairstyleCoreItems = [
  'Product Knowledge',
  'Hair Tool Knowledge',
  'Spray Knowledge',
  'Machinery Knowledge',
  'Stuffing Knowledge',
  'Crimping Knowledge',
  'Back Combing Techniques',
  'Hair Preparation Knowledge',
  'Sectioning Knowledge',
  'Spreading, Pulling & Gapping Techniques',
]

const hairstyleCreationsItems = [
  'Various Types of Traditional Hairstyles',
  'Types of Puff',
  'Various Types of Indo-Western Hairstyles',
  'Various Types of Braids',
  'Various Types of Open Hairstyles',
  'Uses and Application of Hair Extensions',
  'Quick Bridal Hairstyles',
  'Maharashtrian Khopa',
  'Messy Hairstyles',
  'Various Types of Curl Hairstyles',
  'Middle Partition Hairstyles',
  'Side Partition Hairstyles',
  'Mermaid Hairstyles',
  'High Pony Hairstyle',
  'High Bun Hairstyle',
  'South Indian Choti Hairstyle',
  'Lace Hairstyles',
  'Sleek Look Hairstyle',
]

const hairstylePhotos = [
  { src: '/images/hairstyle-1.jpg', alt: 'Textured bridal bun hairstyle with floral pins' },
  { src: '/images/hairstyle-2.jpg', alt: 'Side-swept curly reception hairstyle' },
  { src: '/images/hairstyle-3.jpg', alt: 'Half-up open curls hairstyle with butterfly accessories' },
  { src: '/images/hairstyle-4.jpg', alt: 'Messy bridal bun with fresh floral detailing' },
  { src: '/images/hairstyle-5.jpg', alt: 'Long mermaid braid bridal hairstyle' },
]

export function HairstyleSyllabusSection() {
  return (
    <section
      className="relative isolate border-t border-[#f1d5ca] bg-[radial-gradient(ellipse_at_12%_10%,rgba(248,216,230,0.65)_0%,transparent_45%),linear-gradient(180deg,#fdf1f6_0%,#fff6f9_100%)] px-3.5 py-12 sm:px-6 sm:py-16 lg:py-20"
      id="hairstyle-syllabus"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[28px] border border-[#e8c99f]/70 sm:inset-4"
      />

      <div className="relative z-10 mx-auto max-w-[1120px]">
        <ShowcaseHeader
          eyebrow="Module 03 • Hair Artistry"
          title="Hairstyle"
          accent="Syllabus"
          subtitle="From foundational hair prep, tools and extensions to signature bridal buns and Indo-Western styles."
        />

        <div className="grid grid-cols-1 items-start gap-4 sm:gap-5 lg:grid-cols-2">
          <SyllabusModuleCard
            badge="01"
            title="Prep, Tools & Core Techniques"
            items={hairstyleCoreItems}
            variant="light"
          />
          <SyllabusModuleCard
            badge="02"
            title="Bridal, Traditional & Trendy Hairstyles"
            items={hairstyleCreationsItems}
            variant="blush"
            twoColumns
          />
        </div>

        <div className="mt-5 grid grid-cols-6 gap-2 sm:mt-6 sm:gap-3 lg:grid-cols-5">
          {hairstylePhotos.map((photo, index) => (
            <div
              key={photo.src}
              className={`group overflow-hidden border border-[#e8c99f] bg-white shadow-[0_10px_22px_rgba(119,11,67,0.1)] ${
                index < 3
                  ? 'col-span-2 rounded-[14px] lg:col-span-1 lg:rounded-[20px]'
                  : 'col-span-3 rounded-[16px] lg:col-span-1 lg:rounded-[20px]'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className={`w-full object-cover object-top transition-transform duration-300 group-hover:scale-105 ${
                  index < 3 ? 'aspect-[3/3.5]' : 'aspect-[4/3.4] lg:aspect-[3/3.5]'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
