/**
 * Owner-Reviewable Translation Dictionary (English / Telugu)
 * Edit any Telugu ('te') string below to refine phrasing.
 */
export type Language = 'en' | 'te';

export const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      projects: 'Projects',
      estimate: 'Instant Estimate',
      blog: 'Blog',
      contact: 'Contact',
      getQuote: 'Get a Free Quote',
    },
    hero: {
      headline: 'We Build Websites That Bring You Customers.',
      subheadline:
        'TrioCraft is a Hyderabad design & development studio. We build your website — and our promotion team brings your first customers to it.',
      ctaPrimary: 'Get a Free Quote',
      ctaWork: 'See Our Work',
      ctaDemos: 'Live Demos',
    },
    pricing: {
      badge: 'Transparent Packages',
      heading: 'Simple, Clear Pricing',
      subheading: 'Choose a package that fits your stage — or request a custom quote.',
      cta: 'Get a Free Quote',
    },
    restaurant: {
      headline: 'Websites for Restaurants in Hyderabad',
      pilotCta: 'Claim a Pilot Slot',
    },
    contact: {
      heading: 'Let’s Build Something Great',
      submit: 'Send Message',
    },
  },
  te: {
    nav: {
      home: 'హోమ్',
      about: 'మా గురించి',
      services: 'సేవలు',
      projects: 'ప్రాజెక్టులు',
      estimate: 'అంచనా ధర',
      blog: 'బ్లాగ్',
      contact: 'సంప్రదించండి',
      getQuote: 'ఉచిత కోట్ పొందండి',
    },
    hero: {
      headline: 'మీ వ్యాపారానికి కస్టమర్లను తెచ్చే వెబ్‌సైట్లు మేము నిర్మిస్తాము.',
      subheadline:
        'TrioCraft హైదరాబాద్‌లోని డిజైన్ & డెవలప్‌మెంట్ స్టూడియో. మేము మీ వెబ్‌సైట్‌ను నిర్మిస్తాము — మా ప్రమోషన్ టీమ్ మీకు మొదటి కస్టమర్లను తీసుకువస్తుంది.',
      ctaPrimary: 'ఉచిత కోట్ పొందండి',
      ctaWork: 'మా ప్రాజెక్టులు చూడండి',
      ctaDemos: 'లైవ్ డెమోలు',
    },
    pricing: {
      badge: 'పారదర్శక ప్యాకేజీలు',
      heading: 'సులభమైన, స్పష్టమైన ధరలు',
      subheading: 'మీ వ్యాపారానికి సరిపోయే ప్యాకేజీని ఎంచుకోండి — లేదా కస్టమ్ కోట్ అడగండి.',
      cta: 'ఉచిత కోట్ పొందండి',
    },
    restaurant: {
      headline: 'హైదరాబాద్ రెస్టారెంట్ల కోసం వెబ్‌సైట్లు',
      pilotCta: 'పైలట్ స్లాట్ బుక్ చేయండి',
    },
    contact: {
      heading: 'మీ ప్రాజెక్ట్‌ను ప్రారంభిద్దాం',
      submit: 'సందేశం పంపండి',
    },
  },
} as const;
