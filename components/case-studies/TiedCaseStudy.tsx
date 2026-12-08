import CaseStudyTemplate, { type CaseStudyContent } from '@/components/CaseStudyTemplate';

const content: CaseStudyContent = {
  title: 'Tied',
  label: 'Internship · UX research & design',
  outcome: 'Designed the "Relationship Roast," a compatibility feature that turns swiping into something worth sharing for a Gen Z audience.',
  stats: [
    { value: '15+', label: 'User feedback sessions' },
    { value: '4', label: 'Weeks to handoff' },
    { value: 'Gen Z', label: 'Target audience' }
  ],
  // Order of the hero phones: [0] starts in front, [1] on the right, the last one on the left.
  heroImages: [
    { src: '/images/tied-final-add-players.png', alt: 'Relationship Roast start screen with player 1 and a prompt to add player 2', width: 410, height: 889, label: 'Add players' },
    { src: '/images/tied-final-players-added.png', alt: 'Relationship Roast with both players added', width: 410, height: 889, label: 'Players matched' },
    { src: '/images/tied-final-ready.png', alt: 'Players are you ready? screen with a Start button', width: 409, height: 889, label: 'Ready check' },
    { src: '/images/tied-final-results.png', alt: 'Calculating results screen with both players and a heart', width: 410, height: 889, label: 'Results' },
    { src: '/images/tied-outcome.png', alt: 'Tied app splash screen: Connections that actually matter, with a Get Started button', width: 760, height: 1348, label: 'Welcome' }
  ],

  overview: {
    problem: "Compatibility features across dating apps felt shallow and score-driven, offering little insight into whether a couple's dynamic could last.",
    role: 'UX Research & Design Intern. Wireframes, mockups, affinity maps, hi-fi prototypes, and user pathways.',
    team: 'Founder, senior UX designer & engineers',
    timeline: 'Jun – Aug 2025 · 4-week project',
    tools: 'Figma',
    skills: 'UX Research, UI Design, User Testing, Prototyping'
  },

  context: {
    title: 'Compatibility worth sharing',
    body: 'As a UX Research & Design Intern at Tied, I designed a playful, shareable "Relationship Roast": an honest, slightly cheeky compatibility flow for two players, built for a Gen Z sense of humor.'
  },

  decisions: [
    {
      title: 'Sketch the flow on paper',
      body: 'I outlined the project scope and sketched user flows for how the compatibility evaluation should unfold.',
      images: [
        { src: '/images/tied-1.png', alt: 'Tied paper wireframes: screen flow', width: 1074, height: 1554, caption: 'Paper wireframes: screen flow.' },
        { src: '/images/tied-2.png', alt: 'Tied paper wireframes: results and scale', width: 1550, height: 1082, caption: 'Paper wireframes: results and scale.' }
      ]
    },
    {
      title: 'Test the hooks early',
      body: 'After reviews with the senior UX designer and engineers, I built a low-fi Figma prototype and ran 15+ user tests and interviews on its navigation and text hooks.',
      placeholder: 'Low-fidelity Figma prototype'
    },
    {
      title: 'Map what users felt',
      body: 'I organized test results into hooks, symptoms, action items, scale, and sharing screens, noting common reactions to refine the design.',
      image: {
        src: '/images/tied-3.png',
        alt: 'Tied affinity mapping in Figma',
        width: 2994,
        height: 1558,
        caption: 'Affinity map of user test results.'
      }
    },
    {
      title: 'Hand off with care',
      body: "I wrote step-by-step notes on the feature's navigation and user flow so engineers could build it as designed."
    }
  ],

  finalDesign: {
    title: 'A roast for two',
    highlights: [
      { title: 'Player setup', body: 'Both players join before the roast begins.' },
      { title: 'Ready check', body: 'A playful "Players, are you ready?" moment before the questions.' },
      { title: 'Results reveal', body: 'A calculating screen builds anticipation before the compatibility results.' },
      { title: 'Consistent look', body: 'Palette and copy refined with the senior UX designer.' }
    ]
  }
};

export default function TiedCaseStudy() {
  return <CaseStudyTemplate content={content} />;
}
