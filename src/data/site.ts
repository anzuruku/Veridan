// Everything the whole site needs to know about the business lives here.
// To rename the business, change `brand` and `shortName`. The descriptions below follow it.

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

const brand = 'Veridan Digital';

export const site = {
  name: brand,
  shortName: 'Veridan',
  url: 'https://veridandigital.pages.dev', // the live address, no trailing slash. Update when the domain changes.
  headline: "We build and run your business online, so it keeps working for you even when you're not.",
  subhead: `${brand} is founder-led. We build websites, AI agents and automation, light and fast, so they work well even on a poor connection.`,
  description: `${brand} is a founder-led digital consultancy based in Uganda, working with clients in Uganda and South Sudan. We help businesses and schools find what is slowing their work down and put practical systems in place: websites, AI agents, automation and online admin.`,
  placeStory:
    'We build from a border town where connections drop and power cuts are normal, so what we make is light, fast and built to keep working.',
  handover:
    'You own what you pay for. At handover we transfer all accounts, files and logins, and show you how to run it.',
  teamLine:
    'We are founder-led. You deal directly with the founder, and we bring in specialists when a project needs them.',
  location: 'Based in Uganda, serving Uganda and South Sudan.',
  email: 'jacobanzuruku@gmail.com', // temporary. Replace with a business email once the domain is bought.
  whatsapp: '256761634749', // digits only with country code. Leave empty to hide the button.
  linkedinUrl: '', // company LinkedIn page address. Leave empty until the page is active.
  googleBusinessUrl: '', // Google Business Profile link. Leave empty until the profile is live.
  bookingUrl: '', // your Cal.com link. Leave empty to send people to the contact section.
  turnstileSiteKey: '', // public site key from Cloudflare Turnstile. Leave empty to hide the bot check.
  replyTime: 'one working day',
  founder: 'Anzuruku Jacob',
  tagline: 'Reliable digital systems. Built to keep working.',
  positioning: 'Reliable digital systems for businesses operating with limited connectivity and resources.',
  nav: [
    {
      label: 'Services',
      href: '/services/',
      children: [
        { label: 'Websites', href: '/services/#startup-launch' },
        { label: 'AI agents and automation', href: '/services/#ai-automation' },
        { label: 'Improve your website', href: '/services/#website-improvement' },
        { label: 'Care and admin plans', href: '/services/#website-care' },
      ],
    },
    {
      label: 'Portfolio',
      href: '/portfolio/',
      children: [
        { label: 'Sudd Library', href: '/portfolio/sudd-library/' },
        { label: 'SokoNort', href: '/portfolio/sokonort/' },
      ],
    },
    { label: 'How we work', href: '/how-we-work/' },
    {
      label: 'About',
      href: '/about/',
      children: [
        { label: 'Our story', href: '/about/' },
        { label: 'Who you will work with', href: '/about/#team' },
      ],
    },
  ] as NavItem[],
  proof: [
    'Live work, built and deployed by Veridan Digital',
    'A written scope before you pay',
    'Pay in milestones, as work is delivered',
  ],
  process: [
    { title: 'Diagnose and scope', text: 'We find what is slowing your work down, then agree the scope, price and timeline in writing.' },
    { title: 'Build', text: 'You see progress at each milestone, not just at the end.' },
    { title: 'Review', text: 'You ask for changes before anything is final.' },
    { title: 'Hand over', text: 'We go live. At handover we transfer all accounts, files and logins, and show you how to run it.' },
  ],
};
