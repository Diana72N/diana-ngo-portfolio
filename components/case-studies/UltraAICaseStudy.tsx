import CaseStudyTemplate, { type CaseStudyContent } from '@/components/CaseStudyTemplate';

const content: CaseStudyContent = {
  title: 'Ultra',
  label: 'Internship · Lead UI/UX designer',
  outcome: "Led the design of Ultra's website and iOS app, an AI college admissions guide, improving the flow from landing page to sign-up.",
  stats: [
    { value: '80%', label: 'Mobile download boost in 1 month' },
    { value: '2×', label: 'Visits & sign-ups' },
    { value: '40K', label: 'Social views' }
  ],
  // Order of the hero phones: [0] starts in front, [1] on the right, the last one on the left.
  heroImages: [
    { src: '/images/ultra-final-login.png', alt: 'Ultra login screen with email and Google sign-in', width: 444, height: 962, label: 'Login' },
    { src: '/images/ultra-final-onboarding.png', alt: 'Ultra onboarding asking for name, state, and city', width: 444, height: 962, label: 'Onboarding' },
    { src: '/images/ultra-final-advisor.png', alt: 'Say hello to your Ultra Advisor screen with a Call Me button', width: 444, height: 962, label: 'Advisor call' }
  ],

  overview: {
    problem: 'Low engagement with high schoolers: low click-through, an unclear value proposition, and a confusing path from landing page to sign-up.',
    role: 'UI/UX Design & Marketing Intern. Information architecture, visual design, user flows, animations, and demo prototypes.',
    team: 'Founders of a Y Combinator-backed startup',
    timeline: 'Jan – Apr 2025 · 4 months',
    tools: 'Figma, Webflow',
    skills: 'UI Design, Mobile Design, Typography, Prototyping'
  },

  context: {
    title: 'Win over high schoolers, fast',
    body: 'Ultra, a Y Combinator-backed startup, needed a simple, welcoming interface that drove student engagement and sign-ups, and a successful iOS launch, all within 4 months.'
  },

  decisions: [
    {
      title: 'Design the questionnaire flow',
      body: "I studied Ultra's interface and designed an optimal flow for the questionnaire that estimates college admission chances.",
      placeholder: 'Questionnaire user flow'
    },
    {
      title: 'Map the student journey',
      body: 'I defined the high school audience and mapped how students move through Ultra, from discovery to sign-up.'
    },
    {
      title: 'Prototype with the founders',
      body: 'I built wireframes and hi-fi prototypes in Figma with constant founder feedback, then carried the flows to mobile with a simple, consistent structure.',
      image: {
        src: '/images/ultra-strategy.png',
        alt: 'Ultra hi-fi admissions strategy screens',
        width: 1178,
        height: 916,
        caption: 'Hi-fi admissions strategy screens.'
      }
    },
    {
      title: 'Launch on the App Store',
      body: 'I prepared the visual graphics and finalized design flows for the iOS launch in March 2025.',
      image: {
        src: '/images/ultra-app-store.jpg',
        alt: 'Ultra College & Career Mentor listing on the App Store',
        width: 1290,
        height: 2618,
        caption: 'Ultra on the App Store.'
      }
    }
  ],

  finalDesign: {
    title: 'From landing page to sign-up',
    highlights: [
      { title: 'Web redesign', body: 'Redesigned key webpages that doubled site visits and account sign-ups.' },
      { title: 'iOS app', body: 'Mobile flows that keep the brand simple and consistent on every screen size.' },
      { title: 'Social launch', body: 'About 40,000 views across LinkedIn, YouTube, Instagram, and TikTok.' }
    ],
    prototype: {
      href: 'https://useultra.ai/',
      label: 'Visit the live website'
    }
  }
};

export default function UltraAICaseStudy() {
  return <CaseStudyTemplate content={content} />;
}
