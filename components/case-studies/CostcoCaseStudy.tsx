import CaseStudyTemplate, { type CaseStudyContent } from '@/components/CaseStudyTemplate';

const content: CaseStudyContent = {
  title: 'Costco',
  label: 'Team project · Design lead',
  outcome: "Led UIUC Design Innovation's redesign of Costco's mobile app, building a design system first so shopping, services, and account management feel simple.",
  stats: [
    { value: '30+', label: 'Screens redesigned' },
    { value: '20%', label: 'CTR increase' },
    { value: '50+', label: 'Icon components' }
  ],
  // Order of the hero phones: [0] starts in front, [1] on the right, the last one on the left.
  heroImages: [
    { src: '/images/costco-final-item.png', alt: 'Redesigned Costco item page with price and add to cart', width: 403, height: 891, label: 'Item' },
    { src: '/images/costco-final-cart.png', alt: 'Redesigned Costco cart with standard, express, and pickup delivery options', width: 403, height: 891, label: 'Cart' },
    { src: '/images/costco-final-account.png', alt: 'Redesigned Costco account page with a scannable membership QR code and lists', width: 403, height: 877, label: 'Account' }
  ],

  overview: {
    problem: "Information overload, hard-to-find key features, and an experience that wasn't time-efficient for grocery shoppers.",
    role: 'Design Lead. Directed the team from How-Might-We framing and paper wireframes to a design system and hi-fi screens.',
    team: 'UIUC Design Innovation',
    timeline: 'Jan – May 2026',
    tools: 'Figma, paper sketching',
    skills: 'UX Research, Design Systems, Team Leadership, Prototyping'
  },

  context: {
    title: 'Too much app, not enough time',
    body: "Costco's app buried key features under information overload and wasn't time-efficient for grocery shoppers. Our goal: redesign its core flows around a clear design system, so shopping, services, and account management feel simple."
  },

  decisions: [
    {
      title: 'Frame the problem with How-Might-We',
      body: 'We defined 3 How-Might-We statements: make shopping feel less overwhelming, surface relevant features, and make the Costco trip more time-efficient.'
    },
    {
      title: 'Sketch every flow on paper first',
      body: 'I sketched Services, Cart, Explore, Warehouse, Shop, and Account by hand, annotating pain points and options before moving into Figma.',
      image: {
        src: '/images/costco-1.png',
        alt: 'Paper wireframes and flow sketches for the Costco app redesign',
        width: 1822,
        height: 976,
        caption: 'Paper wireframes for the core flows.'
      }
    },
    {
      title: 'Build the system before the screens',
      body: 'A full design system in Nunito Sans, with Costco red and blue, a defined type scale, and core icon components, kept every later screen consistent.',
      placeholder: 'Design system: colors, type, and components'
    },
    {
      title: 'Present and pressure-test',
      body: 'We presented the redesign at the final Design Innovation checkpoint and got feedback on design consistency, navigation changes, and overall team unity.'
    }
  ],

  finalDesign: {
    title: 'Clear delivery, pricing, and membership',
    images: [
      {
        src: '/images/costco-3.png',
        alt: 'Hi-fi Costco account, settings, inbox, insurance services, services, and optical screens',
        width: 1478,
        height: 1596,
        caption: 'More hi-fi screens: account, settings, services, and optical.'
      }
    ],
    highlights: [
      { title: 'Delivery options', body: 'Standard, express, and members-only pickup laid out clearly in the cart.' },
      { title: 'Clear pricing', body: 'Prices and quantities easy to scan on every item and in the cart.' },
      { title: 'Member QR code', body: 'A scannable membership code right on the Account page.' }
    ]
  }
};

export default function CostcoCaseStudy() {
  return <CaseStudyTemplate content={content} />;
}
