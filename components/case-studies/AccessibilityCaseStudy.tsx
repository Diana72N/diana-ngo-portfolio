import CaseStudyTemplate, { type CaseStudyContent } from '@/components/CaseStudyTemplate';

const content: CaseStudyContent = {
  title: 'Accessibility Games',
  label: 'Independent study · UX/UI designer',
  outcome: 'Interactive resource pages teaching cognitive, visual, and hearing accessibility, designed to be felt, not just read.',
  stats: [
    { value: '6', label: 'Resource pages' },
    { value: '24', label: 'Dropdowns' },
    { value: '70+', label: 'Icon graphics' }
  ],
  // Order of the hero screens: [0] starts in front, [1] on the right, the last one on the left.
  heroImages: [
    { src: '/images/a11y-3.png', alt: 'Improving Accessibility for Deafness resource page with expandable guidelines', width: 1080, height: 824, label: 'Deafness resource page' },
    { src: '/images/a11y-2.png', alt: 'Scoreboard results page comparing player and computer rounds', width: 1564, height: 1016, label: 'Scoreboard' }
  ],

  overview: {
    problem: 'Dense accessibility research was hard to turn into content people could quickly understand.',
    role: 'UIUC student UX researcher on the Figma design team, designing and prototyping the resource pages.',
    team: 'Advised by Prof. Adler & Dr. Klentenik',
    timeline: 'Aug – Dec 2025',
    tools: 'Figma, FigmaMake, AI',
    skills: 'UX Research, Accessibility, Prototyping, Interaction Design'
  },

  context: {
    title: 'Designing empathy into education',
    body: 'For my independent study, I joined the team building the Accessibility Games, an educational resource on cognitive, visual, and hearing challenges. My first examples were too technical or overloaded with information, so the goal became pages that make accessibility understandable through interaction, not just text.'
  },

  decisions: [
    {
      title: 'Scope six resource pages',
      body: 'With Prof. Adler and Dr. Klentenik, I scoped 6 pages: Color Blindness, Blindness, Low Vision, Dyslexia, Deafness, and Motor Impairments.'
    },
    {
      title: "Show, don't just tell",
      body: 'I designed and prototyped 24 dropdowns, each paired with a unique example graphic illustrating a specific accessibility challenge.',
      placeholder: 'Dropdowns with example graphics'
    },
    {
      title: 'Make each topic scannable',
      body: 'One carousel infographic per page, 6 in total, made each accessibility topic visually digestible.',
      image: {
        src: '/images/a11y-1.png',
        alt: 'Color blindness carousel component variations',
        width: 1184,
        height: 966,
        caption: 'Carousel component variations for color blindness.'
      }
    },
    {
      title: 'Test, then simplify',
      body: 'Testing with our advisors and UIUC students, I iterated on feedback and practiced empathy to simplify the user flow.'
    }
  ],

  finalDesign: {
    title: 'Learning through play',
    highlights: [
      { title: 'Resource pages', body: 'Color Blindness, Blindness, Low Vision, Dyslexia, Deafness, and Motor Impairments.' },
      { title: 'Results page', body: 'A win/loss scoreboard comparing player and computer rounds.' },
      { title: 'Icon system', body: '70+ icons with an alternating placement and selection system used throughout the games.' }
    ]
  }
};

export default function AccessibilityCaseStudy() {
  return <CaseStudyTemplate content={content} />;
}
