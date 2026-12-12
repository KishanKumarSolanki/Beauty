import { useEffect, useState } from 'react'

const learningAreas = [
  {
    title: 'Professional Makeup Skills',
    items: ['Basic to Advanced Makeup', 'HD and Bridal Makeup', 'Airbrush and Waterproof Makeup', 'Skin Preparation and Product Knowledge', 'Professional Eye Makeup', 'Hairstyling and Saree Draping'],
  },
  {
    title: 'Social Media Marketing',
    items: ['Instagram Marketing', 'Instagram Page Management', 'Content Strategy and Planning', 'Reels Marketing', 'Social Media Growth Strategies', 'Understanding Instagram Insights', 'Building an Online Presence', 'Attracting Potential Clients Through Social Media'],
  },
  {
    title: 'Business Management',
    items: ['How to Start Your Own Makeup Business', 'Business Planning and Goal Setting', 'Pricing Your Makeup Services', 'Client Management', 'Handling Client Enquiries', 'Booking and Appointment Management', 'Customer Relationship Management', 'Professional Communication', 'Managing Your Income and Business Expenses'],
  },
  {
    title: 'Photography & Videography',
    items: ['Makeup Photography Basics', 'Professional Bridal Photography', 'Camera Handling and Basic Settings', 'Lighting Techniques', 'Video Shooting Techniques', 'Reels and Content Creation', 'Before-and-After Photography', 'Creating Professional Makeup Portfolios'],
  },
  {
    title: 'Video Editing & Content Creation',
    items: ['Instagram Reels Editing', 'Video Transitions and Effects', 'Adding Music and Text', 'Creating Engaging Beauty Content', 'Editing Makeup Transformation Videos', 'Content Presentation Techniques'],
  },
  {
    title: 'Personal Branding',
    items: ['Building Your Own Makeup Artist Identity', 'Creating a Professional Instagram Profile', 'Developing Your Personal Brand', 'Building Trust and Credibility', 'Portfolio Development', 'Content Positioning', 'Establishing Yourself as a Professional Makeup Artist'],
  },
  {
    title: 'Self-Confidence & Personality Development',
    items: ['Building Confidence as a Makeup Artist', 'Public Speaking', 'Communication Skills', 'Camera Confidence', 'Client Interaction', 'Professional Body Language', 'Overcoming Stage Fear', 'Developing a Positive Mindset', 'Presenting Yourself Professionally'],
  },
]

const courses = [
  'Basic to international diploma in makeup and hairstyle',
  'Diploma course in only makeup',
  'Diploma course in only hairstyles',
]

const brochurePages = [
  { src: '/images/brochure-1-founder-intro.webp', title: 'Meet the Founder', alt: 'Pragati Makeup Studio founder introduction brochure page' },
  { src: '/images/brochure-2-diploma-fees.webp', title: 'Diploma & Fees', alt: 'Diploma course details and fees brochure page' },
  { src: '/images/brochure-3-important-topics.webp', title: 'Important Topics', alt: 'Important course topics brochure page' },
  { src: '/images/brochure-4-makeup-syllabus-1.webp', title: 'Makeup Syllabus', alt: 'Makeup syllabus, first brochure page' },
  { src: '/images/brochure-5-makeup-syllabus-2.webp', title: 'Makeup Syllabus', alt: 'Makeup syllabus, second brochure page' },
  { src: '/images/brochure-6-hairstyle-syllabus.webp', title: 'Hairstyle Syllabus', alt: 'Hairstyle syllabus brochure page' },
  { src: '/images/brochure-7-other-benefits.webp', title: 'Other Benefits', alt: 'Additional course benefits brochure page' },
]

const testimonials = [
  { text: "I didn't think I could do it, but the final result is so beautiful.", source: 'Anonymous student', isQuote: true },
  { text: "I can't believe I created this look.", source: 'Anonymous student', isQuote: true },
  { text: 'A student who felt nervous at first gained confidence after seeing her final work.', source: 'Anonymous student story', isQuote: false },
  { text: 'A complete fresher created a Maharashtrian bridal look for her final exam.', source: 'Anonymous student story', isQuote: false },
  { text: 'A student went from having no confidence to feeling proud of her final work.', source: 'Anonymous student story', isQuote: false },
]

function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [])

  const visibleTestimonials = [0, 1, 2].map((offset) => testimonials[(activeIndex + offset) % testimonials.length])

  return (
    <section className="testimonials section" id="testimonials">
      <div className="section-heading">
        <p className="eyebrow">Student Testimonials</p>
        <h2>Stories from our students</h2>
      </div>
      <div className="testimonial-grid" aria-roledescription="carousel" aria-label="Student testimonials" aria-live="polite">
        {visibleTestimonials.map((testimonial, index) => (
          <article className="testimonial-card" key={`${activeIndex}-${index}`}>
            {testimonial.isQuote && <span className="testimonial-quote-mark" aria-hidden="true">“</span>}
            <p className="testimonial-text">{testimonial.text}</p>
            <p className="testimonial-source">{testimonial.source}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function App() {
  return (
    <>
    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />Pragati Makeup Studio</p>
          <h1>Turn your passion for <span>makeup</span> into a <span>profession!</span></h1>
          <p className="hero-description">Become a professional makeup artist with expert training and practical experience.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="https://wa.me/918104726039">Enquire now <span aria-hidden="true">→</span></a>
            <a className="button button-light" href="#courses">Explore our courses</a>
          </div>
        </div>
        <div className="hero-image-wrap">
          <div className="hero-poster-bar"><span>✧ &nbsp;35 Days International Diploma</span><span>11 Jan 2027</span></div>
          <img className="hero-image" src="/images/hero-batch-poster.webp" alt="35 Days International Diploma batch poster for Pragati Makeup Studio, Vashi Navi Mumbai" />
        </div>
      </section>

      <section className="learning section" id="learn">
        <div className="section-heading learning-heading">
          <p className="eyebrow">What You Will Learn</p>
          <h2>Beyond Makeup – Learn How to Build Your Own Beauty Business!</h2>
          <p>At Pragati Makeup Studio, we believe that becoming a successful makeup artist requires more than just makeup skills.</p>
          <p>Along with professional makeup training, we focus on business knowledge, marketing, content creation, personal branding and confidence building to help students establish themselves in the beauty industry.</p>
        </div>
        <div className="learning-grid">
          {learningAreas.map((area, index) => (
            <article className="learning-card" key={area.title}>
              <div className="learning-title"><span>{String(index + 1).padStart(2, '0')}</span><h3>{area.title}</h3></div>
              <ul>{area.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="courses section" id="courses">
        <div className="section-heading">
          <p className="eyebrow">Our Diploma Courses</p>
          <h2>Choose your course</h2>
        </div>
        <div className="course-list">
          {courses.map((course, index) => (
            <article className="course-card" key={course}>
              <span className="course-number">0{index + 1}</span>
              <h3>{course}</h3>
              <a href="https://wa.me/918104726039" aria-label={`Enquire about ${course}`}>Enquire on WhatsApp <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
        <div className="brochure-download-wrap">
          <a className="brochure-download" href="/Pragati-Makeup-Studio-Course-Brochure.pdf" download="Pragati-Makeup-Studio-Course-Brochure.pdf">
            Download Course Brochure (PDF)
          </a>
        </div>
      </section>

      <section className="brochure section" id="brochure">
        <div className="section-heading">
          <p className="eyebrow">Course Brochure</p>
          <h2>Explore the course details</h2>
          <p className="brochure-intro">Take a closer look at the syllabus, course benefits and academy information.</p>
        </div>
        <div className="brochure-grid">
          {brochurePages.map((page, index) => (
            <a className="brochure-page" href={page.src} target="_blank" rel="noreferrer" key={page.src} aria-label={`Open brochure page: ${page.title}`}>
              <img src={page.src} alt={page.alt} loading="lazy" />
              <span className="brochure-page-caption"><span>{String(index + 1).padStart(2, '0')}</span>{page.title}</span>
            </a>
          ))}
        </div>
        <div className="brochure-download-wrap">
          <a className="brochure-download" href="/Pragati-Makeup-Studio-Course-Brochure.pdf" download="Pragati-Makeup-Studio-Course-Brochure.pdf">
            Download Complete Brochure (PDF)
          </a>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="about-image">
          <img src="/founder-pragati.webp" alt="Pragati, founder of Pragati Makeup Studio" />
        </div>
        <div className="about-copy">
          <p className="eyebrow">About the Academy</p>
          <h2>Learn, practise and build your beauty career.</h2>
          <p>Pragati Makeup Studio is a professional makeup academy dedicated to training aspiring makeup artists and helping them build successful careers in the beauty industry.</p>
          <p>We provide professional makeup education with practical training, personal guidance, real-model practice and industry-focused learning.</p>
          <p>Our goal is to develop skilled, confident and independent professional makeup artists.</p>
        </div>
      </section>

      <TestimonialsCarousel />

      <footer className="footer">
        <div className="footer-brand"><img src="/pragati-logo.webp" alt="" /><div><h2>Pragati Makeup Studio</h2><p>Professional Makeup Academy</p></div></div>
        <div className="footer-contact">
          <a href="tel:+918104726039">81047 26039</a>
          <a href="https://wa.me/918104726039">WhatsApp</a>
          <a href="https://www.instagram.com/pragati_makeup_studio/">@pragati_makeup_studio</a>
        </div>
        <p className="location">BSEL Tech Park, Vashi, Navi Mumbai, Maharashtra</p>
      </footer>

    </main>
    <div className="floating-contact" aria-label="Quick contact">
      <a className="floating-phone" href="tel:+918104726039" aria-label="Call Pragati Makeup Studio">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.56 3.58.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.19 2.46.56 3.58a1 1 0 0 1-.25 1.01l-2.19 2.2Z" /></svg>
      </a>
      <a className="floating-whatsapp" href="https://wa.me/918104726039" aria-label="Chat with Pragati Makeup Studio on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.59 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.5-8.42ZM12.09 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.85 9.85 0 0 1-1.52-5.25c0-5.46 4.45-9.91 9.91-9.91 2.64 0 5.13 1.03 7 2.9a9.85 9.85 0 0 1 2.9 7.01c0 5.46-4.45 9.91-9.91 9.91Zm5.44-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.47-2.4-1.49-.89-.8-1.5-1.78-1.68-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.23 5.14 4.53.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.09 1.77-.73 2.02-1.43.25-.7.25-1.3.18-1.43-.08-.12-.28-.2-.58-.35Z" /></svg>
        <span className="floating-whatsapp-label">WhatsApp us</span>
      </a>
    </div>
    </>
  )
}

export default App
