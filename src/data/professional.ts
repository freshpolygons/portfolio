type Award = {
  title: string
  distinction: string
  description: string
  document?: string
}

// The three awards listed first receive the featured treatment.
export const awards: Award[] = [
  {
    title: 'Rstars Spot Award',
    distinction: 'Innovation',
    description: 'Developed three interactive 3D diesel engine models that classroom instructors could launch from PowerPoint and manipulate in real time, enhancing instructor-led technical training.',
  },
  {
    title: 'Rstars Spot Award',
    distinction: 'Collaboration',
    description: 'Co-established a shared OneNote knowledge repository of reusable HTML5 Canvas and JavaScript resources that continued to save development time years after its introduction.',
  },
  {
    title: 'IIS Spot Award',
    distinction: 'Outstanding Performance, 2014',
    description: 'Recognized for developing interactive learning games for NCR, including Fast Checkout, Reveal, Lingo Bowl, On Target, and Glossary.',
  },
  {
    title: 'Rstars Spot Award',
    distinction: 'Collaboration',
    description: 'Recognized for developing key 3D instructional visuals supporting the NMTF course.',
  },
  {
    title: 'Rstars Spot Award',
    distinction: 'Respect',
    description: 'Recognized for adapting to established production workflows and rapidly delivering Harley-Davidson motorcycle carousels.',
  },
  {
    title: 'IIS Spot Award',
    distinction: 'Development Excellence, 2015',
    description: 'Recognized for PSAV Development Excellence.',
  },
]

export const credentials = [
  {
    title: 'Adobe Certified Expert (ACE) — Adobe Flash CS6',
    type: 'Certification',
    issuer: 'Adobe Systems Incorporated',
    date: '2013',
  },
  {
    title: 'Introduction to Articulate Storyline 2',
    type: 'Training course completion',
    issuer: 'Accelebrate',
    date: 'January 2015',
  },
  {
    title: 'Introduction to Adobe Captivate 8',
    type: 'Training course completion',
    issuer: 'Accelebrate',
    date: 'June 2015',
  },
]

export const recommendation = {
  name: 'Todd Sand',
  role: 'Media Department Manager',
  employer: 'Raytheon Professional Services',
  date: 'October 17, 2019',
  dateTime: '2019-10-17',
  excerpts: [
    'Bill has a creative mind and is passionate about the quality of his work.',
    'Bill has also been a contributor of many business development and professional demonstrations, where he, with great energy and enthusiasm, has coached and educated several individuals with VR experiences.',
  ],
}

export const experience = [
  {
    employer: 'Orc Powered Games LLC',
    dates: '2025–Present',
    summary: 'I independently engineer and develop products across learning management, AI agent orchestration and workflow automation, developer and multimedia production tooling, reusable frameworks, and interactive applications. My work also includes game development and commercial digital product development and publishing.',
  },
  {
    employer: 'ObjectiveEd',
    dates: '2020–2025',
    summary: 'I led Unity engineering for commercial educational applications, from design and implementation through QA and deployment. I built a configurable curriculum application supporting approximately 35 guided lessons and 15 interactive games, and authoring tools that let writers and QA work independently across approximately ten interactive fiction titles. I also developed accessible experiences for blind and low-vision learners and handled native iOS integration and authentication APIs.',
  },
  {
    employer: 'Raytheon Professional Services',
    dates: '2012–2020',
    summary: 'I developed enterprise digital courseware in SCORM and Tin Can/xAPI environments using proprietary LMS platforms and course wrappers. I worked with instructional designers and subject matter experts to turn storyboards and technical content into reusable course templates, client-branded training, illustrations, animation, and 3D media. I also built interactive simulations and immersive applications and contributed to commercially scoped training, technology demonstrations, and business development.',
  },
]
