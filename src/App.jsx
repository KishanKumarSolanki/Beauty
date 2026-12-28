import { HeroSection } from './components/HeroSection'
import { DiplomaCourseSection } from './components/DiplomaCourseSection'
import { ImportantTopicsSection } from './components/ImportantTopicsSection'
import { MakeupSyllabusSection } from './components/MakeupSyllabusSection'
import { HairstyleSyllabusSection } from './components/HairstyleSyllabusSection'
import { OtherBenefitsSection } from './components/OtherBenefitsSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { StudentReviewVideosSection } from './components/StudentReviewVideosSection'

import { AcademyVideosSection } from './components/AcademyVideosSection'
import { ViralVideosSection } from './components/ViralVideosSection'
import { BookYourSeatSection } from './components/BookYourSeatSection'
import { FloatingContact } from './components/FloatingContact'

function App() {
  return (
    <>
      <main className="overflow-hidden">
        <HeroSection />
        <DiplomaCourseSection />
        <ImportantTopicsSection />
        <MakeupSyllabusSection />
        <HairstyleSyllabusSection />
        <OtherBenefitsSection />
        <TestimonialsSection />
        <StudentReviewVideosSection />
        <AcademyVideosSection />
        <ViralVideosSection />
        <BookYourSeatSection />

      </main>
      <FloatingContact />
    </>
  )
}

export default App
