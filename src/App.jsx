import { HeroSection } from './components/HeroSection'
import { DiplomaCourseSection } from './components/DiplomaCourseSection'
import { ImportantTopicsSection } from './components/ImportantTopicsSection'
import { MakeupSyllabusSection } from './components/MakeupSyllabusSection'
import { MakeupAdvancedSyllabusSection } from './components/MakeupAdvancedSyllabusSection'
import { HairstyleSyllabusSection } from './components/HairstyleSyllabusSection'
import { OtherBenefitsSection } from './components/OtherBenefitsSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { BookYourSeatSection } from './components/BookYourSeatSection'
// import { LearningSection } from './components/LearningSection'
// import { CoursesSection } from './components/CoursesSection'
// import { BrochureSection } from './components/BrochureSection'
// import { AboutSection } from './components/AboutSection'
// import { FooterSection } from './components/FooterSection'
import { FloatingContact } from './components/FloatingContact'

function App() {
  return (
    <>
      <main className="overflow-hidden">
        <HeroSection />
        <DiplomaCourseSection />
        <ImportantTopicsSection />
        <MakeupSyllabusSection />
        <MakeupAdvancedSyllabusSection />
        <HairstyleSyllabusSection />
        <OtherBenefitsSection />
        <TestimonialsSection />
        <BookYourSeatSection />
        {/* <LearningSection /> */}
        {/* <CoursesSection /> */}
        {/* <BrochureSection /> */}
        {/* <AboutSection /> */}
        {/* <FooterSection /> */}
      </main>
      <FloatingContact />
    </>
  )
}

export default App
