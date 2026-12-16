import { HeroSection } from './components/HeroSection'
import { DiplomaCourseSection } from './components/DiplomaCourseSection'
import { ImportantTopicsSection } from './components/ImportantTopicsSection'
import { MakeupSyllabusSection } from './components/MakeupSyllabusSection'
import { HairstyleSyllabusSection } from './components/HairstyleSyllabusSection'
import { OtherBenefitsSection } from './components/OtherBenefitsSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { InstagramVideosSection } from './components/InstagramVideosSection'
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
        <InstagramVideosSection />
        <BookYourSeatSection />

      </main>
      <FloatingContact />
    </>
  )
}

export default App
