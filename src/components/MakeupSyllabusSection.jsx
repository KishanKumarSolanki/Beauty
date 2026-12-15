import { ShowcaseHeader, SyllabusModuleCard } from './ShowcaseUI'

const makeupTheoryItems = [
  'Skin Types',
  'Baking',
  'Blush & Highlighter Theory',
  'Face Shapes',
  'Eyes & Eyebrow Shapes',
  'Contouring Theory',
  'Monochromatic & Analogous',
  'Eyeshadow Techniques',
  'Brazilian Techniques',
  'Colour Wheel Theory',
  'Basic to International Products Knowledge',
  'Brush Knowledge',
  'Colour Correction Theory',
  'Undertone Theory',
  'Skin Preparation Knowledge',
  'Skin Tone Knowledge',
]

const foundationTheoryItems = [
  'Liquid Foundation',
  'Cream Foundation',
  'HD Foundation',
  'Powder Foundation',
  'Airbrush Foundation',
  'How to Apply Foundation & Mixing of Foundation',
  'Semi HD Foundation',
  'Full Coverage Foundation',
]

const demonstrationItems = [
  'Maharashtrian Look',
  'Walima Look',
  'Indian Bridal Look',
  'South Indian Look',
  'Western Look',
  'Engagement Look',
  'Sider Makeup Look',
  'Matured Skin Makeup',
  'Western Look or Party Look',
]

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

export function MakeupSyllabusSection() {
  return (
    <section
      className="relative isolate border-t border-[#f1d5ca] bg-[radial-gradient(ellipse_at_12%_10%,rgba(248,216,230,0.65)_0%,transparent_45%),linear-gradient(180deg,#fdf1f6_0%,#fff6f9_100%)] px-3.5 py-12 sm:px-6 sm:py-16 lg:py-20"
      id="makeup-syllabus"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-[28px] border border-[#e8c99f]/70 sm:inset-4"
      />

      <div className="relative z-10 mx-auto max-w-[1120px]">
        <ShowcaseHeader
          eyebrow="Module 01 • Core Artistry"
          title="Makeup"
          accent="Syllabus"
          subtitle="Deep theory, flawless base science and live bridal look demonstrations in class."
        />

        <div className="grid grid-cols-1 items-start gap-4 sm:gap-5 lg:grid-cols-2">
          <SyllabusModuleCard
            badge="01"
            title="Makeup Theory"
            items={makeupTheoryItems}
            variant="light"
            twoColumns
          />

          <div className="grid gap-4 sm:gap-5">
            <SyllabusModuleCard
              badge="02"
              title="Foundation Theory"
              items={foundationTheoryItems}
              variant="light"
            />
            <SyllabusModuleCard
              badge="03"
              title="Makeup Demonstration in Class"
              items={demonstrationItems}
              variant="blush"
              pillItems
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 items-start gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-2">
          <div className="grid gap-4 sm:gap-5">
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
          </div>

          <div className="grid gap-4 sm:gap-5">
            <SyllabusModuleCard
              badge="06"
              title="Eye Makeup Demo"
              items={eyeMakeupItems}
              variant="light"
              twoColumns
            />
            <SyllabusModuleCard
              badge="★"
              title="PMS Special International Makeup's Demo"
              items={internationalDemoItems}
              variant="featured"
              pillItems
            />
          </div>
        </div>
      </div>
    </section>
  )
}
