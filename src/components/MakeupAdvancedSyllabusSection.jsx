import { ShowcaseHeader, SyllabusModuleCard } from './ShowcaseUI'

const skinDemoItems = [
  'Vitiligo Skin',
  'Matured Skin',
  'Problematic Skin',
  'Dusky or Dark Skin',
  'Open Pores Skin',
  'High Pigmentation Skin & Many More',
]

const linerItems = [
  'Foxy Liner',
  'Thick Liner',
  'Wing Liner',
  'Double Wing Liner',
  'Cat Eye Liner',
]

const internationalDemoItems = [
  'Airbrush Makeup',
  'Brazilian Makeup',
  'Dewy Makeup',
]

const eyeMakeupItems = [
  'Single Eyeshadow',
  'Double Eyeshadow',
  'Triple Eyeshadow',
  'Vertical & Horizontal Eyeshadow',
  'Glittery Eyeshadow',
  'Full Cut Crease Eyeshadow',
  'Half Cut Crease Eyeshadow',
  'How to Apply Eye Base',
  'Brazilian Eyeshadow',
  'Halo Eye Eyeshadow',
  'Matte Eyeshadow',
  'Smokey Eyeshadow',
  'Smokey Glittery Eyeshadow',
  'Sunset Eyeshadow',
]

const advancedLooks = [
  { src: '/images/syllabus-2-1.jpg', alt: 'South Indian pastel saree bridal makeup look', featured: true },
  { src: '/images/syllabus-2-2.jpg', alt: 'Dewy soft glam bridal look with maang tikka', featured: false },
  { src: '/images/syllabus-2-3.jpg', alt: 'Royal Walima bridal makeup look with red lips', featured: false },
]

export function MakeupAdvancedSyllabusSection() {
  return (
    <section
      className="relative isolate border-t border-[#f1d5ca] bg-[radial-gradient(ellipse_at_88%_12%,rgba(249,232,216,0.75)_0%,transparent_45%),linear-gradient(180deg,#fff9fb_0%,#fff6f8_100%)] px-3.5 py-12 sm:px-6 sm:py-16 lg:py-20"
      id="makeup-advanced-syllabus"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[28px] border border-[#e8c99f]/70 sm:inset-4"
      />

      <div className="relative z-10 mx-auto max-w-[1120px]">
        <ShowcaseHeader
          eyebrow="Module 02 • Specializations"
          title="Advanced Makeup"
          accent="Syllabus"
          subtitle="Real-skin challenges, precision liners, international finishes and 14 signature eye looks."
        />

        <div className="grid grid-cols-1 items-start gap-4 sm:gap-5 lg:grid-cols-12">
          <div className="grid gap-4 sm:gap-5 lg:col-span-5">
            <SyllabusModuleCard
              badge="04"
              title="Different Types of Skin Demo in Class"
              items={skinDemoItems}
              variant="blush"
            />
            <SyllabusModuleCard
              badge="05"
              title="Liner Application"
              items={linerItems}
              variant="light"
              pillItems
            />
            <SyllabusModuleCard
              badge="★"
              title="PMS Special International Makeup's Demo"
              items={internationalDemoItems}
              variant="featured"
              pillItems
            />
          </div>

          <div className="grid gap-4 sm:gap-5 lg:col-span-7">
            <SyllabusModuleCard
              badge="06"
              title="Eye Makeup Demo"
              items={eyeMakeupItems}
              variant="light"
              twoColumns
            />

            <div className="grid grid-cols-[1.05fr_1fr] gap-2.5 sm:gap-3.5">
              {advancedLooks.map((look) => (
                <div
                  key={look.src}
                  className={`group overflow-hidden rounded-[16px] border border-[#e8c99f] bg-white shadow-[0_10px_24px_rgba(119,11,67,0.1)] sm:rounded-[22px] ${
                    look.featured ? 'row-span-2' : ''
                  }`}
                >
                  <img
                    src={look.src}
                    alt={look.alt}
                    loading="lazy"
                    className={`w-full object-cover object-top transition-transform duration-300 group-hover:scale-105 ${
                      look.featured ? 'h-full' : 'aspect-[4/3.3]'
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
