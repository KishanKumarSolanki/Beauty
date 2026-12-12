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

const gallery = [
  { src: '/images/portfolio-maharashtrian.webp', alt: 'Maharashtrian bridal makeup look' },
  { src: '/images/portfolio-dusky-glam.webp', alt: 'Dusky glam makeup look' },
  { src: '/images/portfolio-airbrush-saree.webp', alt: 'Airbrush makeup and saree look' },
  { src: '/images/portfolio-hair-eyes.webp', alt: 'Hairstyle and eye makeup look' },
  { src: '/images/transform-before.webp', alt: 'Makeup before and after transformation' },
]

const studentPhotos = [1, 2, 3, 4, 5].map((number) => ({
  src: `/images/student-${number}.webp`,
  alt: `Pragati Makeup Studio student ${number}`,
}))

function App() {
  return (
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

      <section className="portfolio section" id="portfolio">
        <div className="section-heading">
          <p className="eyebrow">Makeup & Hairstyle</p>
          <h2>Looks from our studio</h2>
        </div>
        <div className="portfolio-grid">
          {gallery.map((photo) => <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" />)}
        </div>
      </section>

      <section className="reviews section" id="reviews">
        <div className="reviews-heading">
          <div>
            <p className="eyebrow">Student Reviews</p>
            <h2>Student Photos</h2>
          </div>
          <p>Photos from Pragati Makeup Studio students.</p>
        </div>
        <div className="student-grid">
          {studentPhotos.map((photo) => <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" />)}
          <img src="/images/student-shoot-bts.webp" alt="Student practising makeup at the studio" loading="lazy" />
        </div>
      </section>

      <section className="about section" id="about">
        <div className="about-image">
          <img src="/images/academy-training.webp" alt="Students learning makeup at the academy" />
        </div>
        <div className="about-copy">
          <p className="eyebrow">About the Academy</p>
          <h2>Learn, practise and build your beauty career.</h2>
          <p>Pragati Makeup Studio is a professional makeup academy dedicated to training aspiring makeup artists and helping them build successful careers in the beauty industry.</p>
          <p>We provide professional makeup education with practical training, personal guidance, real-model practice and industry-focused learning.</p>
          <p>Our goal is to develop skilled, confident and independent professional makeup artists.</p>
        </div>
      </section>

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
  )
}

export default App
