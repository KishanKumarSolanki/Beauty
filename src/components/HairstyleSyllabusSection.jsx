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
          eyebrow="Module 02 • Hair Artistry"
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
      </div>
    </section>
  )
}
