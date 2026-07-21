/*
  All user-facing text lives here, keyed by language.
  - Elements with [data-i18n="a.b.c"] get their textContent replaced.
  - Elements with [data-i18n-placeholder="a.b.c"] get their placeholder replaced.
  - Repeated structures (skills, services, portfolio, testimonials, hero roles,
    terminal lines, stats, social links) are rendered from the arrays below
    instead of being hard-coded into the markup, so a new language object
    is enough to translate the whole site without touching HTML.
  - To add a language: copy the "en" object, translate the values, keep the keys.
*/

const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      services: 'Services',
      work: 'Work',
      testimonials: 'Testimonials',
      contact: 'Contact',
      cta: "Let's Talk"
    },

    hero: {
      eyebrow: 'Full-Stack Developer — est. after too many late nights',
      titleLine1: 'Software that ships.',
      titleLine2: 'Not just software that demos well.',
      roles: ['Web Developer', 'App Developer', 'Telegram Bot Developer'],
      description: "I'm a full-stack developer who ships fast, writes code without landmines in it, and doesn't need three meetings to fix a button. If you want something that just works — you're in the right place.",
      ctaPrimary: "Let's Build Something →",
      ctaSecondary: 'See the Work'
    },

    terminal: {
      lines: [
        { prompt: '$ whoami', output: 'full-stack developer, professional bug creator & destroyer' },
        { prompt: '$ cat skills.txt', output: 'JavaScript, Node.js, React, Telegram Bots, and a suspicious amount of coffee' },
        { prompt: '$ ./deploy_project.sh', output: 'Build successful. Client happy. Shipped.' },
        { prompt: '$ echo $STATUS', output: 'Available for new projects.' }
      ]
    },

    about: {
      kicker: 'About Me',
      heading: 'The Person Behind the Pull Requests',
      subheading: 'Not a chatbot. Not a template. An actual person who reads your requirements twice.',
      p1: "I've been writing code long enough to have strong, occasionally unreasonable opinions about tabs vs. spaces (spaces, for the record). I build full-stack — from the button your visitor clicks to the server quietly doing the heavy lifting behind it.",
      p2: "My process is simple: understand what you actually need (not just what you typed in the brief), build it properly, and test it like it's going to be judged by someone smarter than me — because eventually, it will be. Usually that's me, six months later, wondering what past-me was thinking.",
      p3: 'I don\'t do "good enough." I do the version where the code is clean enough that another developer opens the repo a year from now and doesn\'t immediately close the laptop and reconsider their career choices.',
      stats: [
        { value: '5+', label: 'Years writing production code' },
        { value: '40+', label: 'Projects shipped to real users' },
        { value: '1', label: 'Extremely overworked coffee machine' },
        { value: '0', label: 'Projects abandoned mid-build' }
      ]
    },

    skills: {
      kicker: 'Skills',
      heading: 'Weapons of Choice',
      subheading: 'The stack I actually use — not the one that just looks good on a slide.',
      categories: [
        {
          icon: '🧩',
          title: 'Frontend',
          items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'TypeScript']
        },
        {
          icon: '⚙️',
          title: 'Backend',
          items: ['Node.js', 'Express', 'Python', 'REST APIs', 'PostgreSQL / MongoDB']
        },
        {
          icon: '🤖',
          title: 'Bots & Automation',
          items: ['Telegram Bot API', 'Webhooks', 'Bot Frameworks', 'Cron Jobs', 'Third-party Integrations']
        },
        {
          icon: '🛠️',
          title: 'Tools & Flow',
          items: ['Git', 'Docker', 'CI/CD', 'Figma-to-code', 'Linux']
        }
      ]
    },

    services: {
      kicker: 'Services',
      heading: 'What I Actually Build',
      subheading: 'Three things I\'m genuinely good at. No vague "digital solutions" nonsense.',
      cards: [
        {
          icon: '🌐',
          title: 'Websites That Convert, Not Just Load',
          desc: 'Fast, responsive, SEO-ready sites that make visitors stick around instead of bouncing after three seconds. Built to look sharp on any screen and rank where it actually matters.'
        },
        {
          icon: '💻',
          title: 'Web Apps That Handle Real Work',
          desc: "Dashboards, internal tools, client portals — custom web applications built around your actual workflow, not a generic template pretending to be one."
        },
        {
          icon: '🤖',
          title: 'Telegram Bots That Work While You Sleep',
          desc: "From automated support to payment flows and custom integrations — bots that handle the repetitive stuff so you don't have to babysit a chat 24/7."
        }
      ]
    },

    portfolio: {
      kicker: 'Portfolio',
      heading: "Recent Work (The Kind I'm Proud Of)",
      subheading: 'A few projects that made it to production — and stayed there.',
      viewLabel: 'View Case →',
      projects: [
        {
          initials: 'NS',
          name: 'Nordlight Studio',
          category: 'Website',
          desc: 'A portfolio site for a design studio that needed to look as good as their actual work. Built with a custom CMS so they stop emailing me every time they want to swap a photo.',
          tags: ['HTML/CSS', 'JavaScript', 'Custom CMS']
        },
        {
          initials: 'PC',
          name: 'PulseCRM',
          category: 'Web App',
          desc: 'An internal CRM for a small sales team who were previously running everything through spreadsheets and pure hope. Now they have real-time dashboards and significantly fewer panic Slack messages.',
          tags: ['React', 'Node.js', 'PostgreSQL']
        },
        {
          initials: 'OF',
          name: 'OrderFlow Bot',
          category: 'Telegram Bot',
          desc: 'A Telegram bot that handles order tracking and support for an online store. It answers questions faster than most humans and never asks for a lunch break.',
          tags: ['Telegram API', 'Node.js', 'Webhooks']
        },
        {
          initials: 'MF',
          name: 'Marrow Fitness',
          category: 'Website + Booking',
          desc: 'A booking website for a boutique gym. Clients book classes in three taps; the owner finally stopped managing schedules through voice messages.',
          tags: ['React', 'REST API', 'Stripe']
        },
        {
          initials: 'TB',
          name: 'TicketBeacon',
          category: 'Web App',
          desc: 'An event ticketing platform with real-time seat selection. Built to survive traffic spikes without falling over during a ticket drop.',
          tags: ['Node.js', 'WebSockets', 'MongoDB']
        },
        {
          initials: 'RB',
          name: 'ReplyBot for Freelancers',
          category: 'Telegram Bot',
          desc: 'A bot that pre-qualifies leads and answers FAQs for freelancers, so they only get pinged for messages that actually matter.',
          tags: ['Python', 'Telegram API', 'NLP basics']
        }
      ]
    },

    testimonials: {
      kicker: 'Testimonials',
      heading: "Don't Just Take My Word for It",
      subheading: 'Real projects, real people, suspiciously few complaints.',
      items: [
        {
          quote: 'I sent one vague Figma file and a lot of anxiety. Got back exactly what I imagined, on time, with zero follow-up scolding emails required.',
          name: 'Elena R.',
          role: 'Founder, Nordlight Studio'
        },
        {
          quote: "We didn't know how much time our spreadsheets were stealing until the bot took over. Now I have opinions about automation I never asked for.",
          name: 'Marcus T.',
          role: 'Ops Lead, mid-size retail company'
        },
        {
          quote: "Explained things without the tech jargon, hit every deadline, and didn't disappear after getting paid. Rare combo, genuinely.",
          name: 'Dana K.',
          role: 'Small Business Owner, Marrow Fitness'
        }
      ]
    },

    contact: {
      kicker: 'Contact',
      heading: "Got a Project? Let's Not Overthink It.",
      subheading: "Tell me what you're building. I'll tell you if it's a good idea — and build it either way.",
      labels: {
        name: 'Your Name',
        contact: 'Email or Telegram',
        message: 'What are we building?'
      },
      placeholders: {
        name: "Not 'Anonymous', ideally",
        contact: "Wherever you'll actually reply",
        message: 'The more detail, the fewer follow-up questions'
      },
      submit: 'Send It →',
      submitting: 'Sending…',
      formNote: 'No spam, no sales calls, no "circling back." Just a reply from an actual person — usually within a day.',
      successHeading: 'Message received.',
      successBody: "I'll get back to you faster than your last freelancer did. Promise.",
      socialHeading: 'Or find me where the internet actually is',
      emailLabel: 'Prefer old-fashioned email?',
      social: [
        { label: 'Telegram', url: 'https://t.me/artqwii' }
      ]
    },

    footer: {
      tagline: 'Full-stack developer. Websites, web apps & Telegram bots that actually get used.',
      navHeading: 'Navigate',
      connectHeading: 'Connect',
      copyright: 'KordonDalas. All rights reserved.',
      credit: 'Created by KordonDalas'
    }
  }
};

// Active language. Swap the value (and add the matching object above) to translate the site.
const ACTIVE_LANG = 'en';
