import CaseStudyTemplate, { type CaseStudyContent } from '@/components/CaseStudyTemplate';

const content: CaseStudyContent = {
  title: 'H.E.R.O',
  label: 'Research project · UX designer',
  outcome: 'A nationwide tracker of privacy policy changes across 250+ U.S. institutions, redesigned so researchers find answers faster.',
  stats: [
    { value: '250+', label: 'Institutions tracked' },
    { value: '15%', label: 'Faster search' },
    { value: '30%', label: 'Faster issue resolution' }
  ],
  // Order of the hero screens: [0] starts in front, [1] on the right, the last one on the left.
  heroImages: [
    { src: '/images/hero-3.png', alt: 'H.E.R.O interactive U.S. map dashboard listing universities', width: 2342, height: 1620, label: 'Map dashboard' },
    { src: '/images/hero-4.png', alt: 'H.E.R.O archive viewer with a policy timeline and AI summary', width: 2318, height: 1614, label: 'Archive viewer' },
    { src: '/images/hero-2.png', alt: 'H.E.R.O landing page with search, archive viewer, and AI analysis, plus role-based onboarding', width: 2332, height: 1616, label: 'Landing' }
  ],

  overview: {
    problem: "Researchers had no easy way to search, filter, or compare universities' privacy policies and how people's information is used.",
    role: 'UX Designer. Designed the UI, navigation, and information architecture, and ran weekly stakeholder reviews.',
    team: 'U.S. Higher Education Research Observatory',
    timeline: 'Dec 2025 – Jun 2026',
    tools: 'Figma, FigmaMake',
    skills: 'UX Design, Information Architecture, Stakeholder Management'
  },

  context: {
    title: 'Tracking privacy at scale',
    body: "H.E.R.O tracks historical privacy policy changes across 250+ U.S. institutions, powered by the Internet Archive's Wayback Machine. Our goal: a clear, map-driven interface for searching, filtering, and comparing archived policies, with AI-generated change summaries."
  },

  decisions: [
    {
      title: 'Map the journey before the UI',
      body: 'I mapped the full user flow (landing, search, filters by state, university, and timeframe, results, saving, and export) to align goals before any UI work began.',
      image: {
        src: '/images/hero-1.png',
        alt: 'H.E.R.O user flow diagram from landing page to export',
        width: 974,
        height: 1322,
        caption: 'User flow from landing to export.'
      }
    },
    {
      title: 'Lead with the map',
      body: 'Using FigmaMake, I built the navigation and information architecture around an interactive U.S. map, so researchers can browse all 250+ institutions at a glance.',
      placeholder: 'Early map dashboard explorations'
    },
    {
      title: 'Refine search and filters',
      body: 'Iterating on filters for state, university type, and timeframe cut average search time by 15% in usability testing.',
      placeholder: 'Search and filter iterations'
    },
    {
      title: 'Tighten the feedback loop',
      body: 'Weekly meetings with the project manager resolved usability concerns 30% faster through tight design-feedback loops.'
    }
  ],

  finalDesign: {
    title: 'Search, map, and compare in one place',
    highlights: [
      { title: 'Landing & onboarding', body: 'Explains Search, Archive Viewer, and AI-Powered Analysis up front, with role-based onboarding.' },
      { title: 'Map dashboard', body: 'An interactive U.S. map to browse all 250+ institutions at a glance.' },
      { title: 'Search & filters', body: 'Filter by state, university type, and timeframe.' },
      { title: 'Archive viewer', body: 'A policy timeline with AI summaries of what was added, removed, or modified year over year.' }
    ]
  }
};

export default function UshercCaseStudy() {
  return <CaseStudyTemplate content={content} />;
}
