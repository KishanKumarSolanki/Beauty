const learningAreas = [
  {
    title: 'Professional Makeup Skills',
    items: [
      'Basic to Advanced Makeup',
      'HD and Bridal Makeup',
      'Airbrush and Waterproof Makeup',
      'Skin Preparation and Product Knowledge',
      'Professional Eye Makeup',
      'Hairstyling and Saree Draping',
    ],
  },
  {
    title: 'Social Media Marketing',
    items: [
      'Instagram Marketing',
      'Instagram Page Management',
      'Content Strategy and Planning',
      'Reels Marketing',
      'Social Media Growth Strategies',
      'Understanding Instagram Insights',
      'Building an Online Presence',
      'Attracting Potential Clients Through Social Media',
    ],
  },
  {
    title: 'Business Management',
    items: [
      'How to Start Your Own Makeup Business',
      'Business Planning and Goal Setting',
      'Pricing Your Makeup Services',
      'Client Management',
      'Handling Client Enquiries',
      'Booking and Appointment Management',
      'Customer Relationship Management',
      'Professional Communication',
      'Managing Your Income and Business Expenses',
    ],
  },
  {
    title: 'Photography & Videography',
    items: [
      'Makeup Photography Basics',
      'Professional Bridal Photography',
      'Camera Handling and Basic Settings',
      'Lighting Techniques',
      'Video Shooting Techniques',
      'Reels and Content Creation',
      'Before-and-After Photography',
      'Creating Professional Makeup Portfolios',
    ],
  },
  {
    title: 'Video Editing & Content Creation',
    items: [
      'Instagram Reels Editing',
      'Video Transitions and Effects',
      'Adding Music and Text',
      'Creating Engaging Beauty Content',
      'Editing Makeup Transformation Videos',
      'Content Presentation Techniques',
    ],
  },
  {
    title: 'Personal Branding',
    items: [
      'Building Your Own Makeup Artist Identity',
      'Creating a Professional Instagram Profile',
      'Developing Your Personal Brand',
      'Building Trust and Credibility',
      'Portfolio Development',
      'Content Positioning',
      'Establishing Yourself as a Professional Makeup Artist',
    ],
  },
  {
    title: 'Self-Confidence & Personality Development',
    items: [
      'Building Confidence as a Makeup Artist',
      'Public Speaking',
      'Communication Skills',
      'Camera Confidence',
      'Client Interaction',
      'Professional Body Language',
      'Overcoming Stage Fear',
      'Developing a Positive Mindset',
      'Presenting Yourself Professionally',
    ],
  },
]

export function LearningSection() {
  return (
    <section
      className="relative isolate border-t border-[#f1d5ca] bg-[linear-gradient(140deg,#770b43,#4c072b)] px-5 py-16 text-[#fff9fb] sm:px-6 sm:py-[76px] lg:px-[max(48px,calc((100vw-1168px)/2))] lg:py-[88px]"
      id="learn"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 border border-[#e8c99f] lg:inset-x-[max(14px,calc((100vw-1270px)/2))]"
      />
      <div className="relative z-10 mx-auto mb-8 max-w-[870px] text-center sm:mb-10">
        <p className="mt-0 mb-4 text-[14px] font-bold tracking-[0.1em] text-[#f7e6ad] uppercase">
          What You Will Learn
        </p>
        <h2 className="mt-0 mb-5 font-['Playfair_Display',Georgia,serif] text-[35px] leading-[1.17] font-medium tracking-[-0.025em] text-[#fff9fb] sm:text-[clamp(34px,4vw,48px)]">
          Beyond Makeup – Learn How to Build Your Own Beauty Business!
        </h2>
        <span aria-hidden="true" className="mx-auto mb-4 block h-0.5 w-[66px] bg-[#d9b44a]" />
        <p className="mx-auto mt-2.5 mb-0 max-w-[810px] text-[16px] leading-[1.7] text-[#fdf1f6] sm:text-[17px]">
          At Pragati Makeup Studio, we believe that becoming a successful makeup artist requires more than just makeup skills.
        </p>
        <p className="mx-auto mt-2.5 mb-0 max-w-[810px] text-[16px] leading-[1.7] text-[#fdf1f6] sm:text-[17px]">
          Along with professional makeup training, we focus on business knowledge, marketing, content creation, personal branding and confidence building to help students establish themselves in the beauty industry.
        </p>
      </div>
      <div className="relative z-10 mx-auto grid max-w-[1168px] grid-cols-1 gap-4 lg:grid-cols-2">
        {learningAreas.map((area, index) => (
          <article
            className="rounded-[20px] border border-[#d9b44a] bg-[#fff9fb] px-[21px] py-[23px] text-[#351324] sm:px-[30px] sm:py-7"
            key={area.title}
          >
            <div className="flex items-start gap-3.5 border-b border-[#fbe2ec] pb-[17px]">
              <span className="pt-1 font-['Playfair_Display',Georgia,serif] text-[18px] text-[#b81469]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="m-0 font-['Playfair_Display',Georgia,serif] text-[21px] leading-[1.35] font-medium sm:text-[23px]">
                {area.title}
              </h3>
            </div>
            <ul className="m-0 mt-[18px] grid list-none gap-2.5 p-0">
              {area.items.map((item) => (
                <li
                  key={item}
                  className="relative pl-5 text-[16px] leading-normal text-[#51243b]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-[0.65em] left-0 h-[7px] w-[7px] rounded-full bg-[#d9b44a]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
