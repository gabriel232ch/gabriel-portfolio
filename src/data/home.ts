export const HOME_WORK_SLUGS = [
  'olist-marketplace-analysis',
  'luxury-handbag-pricing-architecture',
  'competitive-positioning-against-giants',
] as const;

export interface HomeArchiveItem {
  type: string;
  date: string;
  title: string;
  note?: string;
}

export const HOME_STATE = {
  profile: {
    eyebrow: 'DATA & COMMERCIAL ANALYST · AI WORKFLOWS · EN / ZH',
    email: 'gabrielchen060@gmail.com',
    linkedin: 'https://www.linkedin.com/in/wentao-chen-476155367',
    github: 'https://github.com/gabriel232ch',
    resumeEnUrl: '/resume/Gabriel-Chen-Resume-EN.pdf',
    resumeZhUrl: '/resume/Gabriel-Chen-Resume-ZH.pdf',
    timezone: 'UTC+8 · Async-first, flexible EU & US overlap',
  },
  intro: {
    statement:
      'I like following questions until they become clearer — and building things that help me think better.',
    portrait: {
      src: '/life/italy/florence-portrait-edited@2x.webp',
      width: 2896,
      height: 2172,
      alt: 'Gabriel at Piazzale Michelangelo in Florence at night, with the cathedral and city lights behind him.',
      caption: 'Florence',
    },
  },
  capabilities: {
    kicker: 'CAPABILITIES & TRACK RECORD',
    heading: 'How I work',
    lede:
      'I investigate where a business is losing ground, check competing explanations and build tools that make the next investigation easier.',
    pillars: [
      {
        index: '01',
        label: 'MARKETPLACE & OPS ANALYTICS',
        title: 'Find where service slipped',
        summary:
          'I use SQL to follow orders over time, compare markets and check how much a shortlist changes when the rules change.',
        proofLabel: 'See Olist study →',
        proofHref: '#olist',
      },
      {
        index: '02',
        label: 'COMMERCIAL & PRICING RESEARCH',
        title: 'Reconcile prices with performance',
        summary:
          'I compare company filings with competitor disclosures and product prices, keeping different currencies, dates and business units separate.',
        proofLabel: 'See Chanel study →',
        proofHref: '#chanel',
      },
      {
        index: '03',
        label: 'AI AGENT WORKFLOWS & SYSTEMS',
        title: 'Build a repeatable research process',
        summary:
          'I compare model answers with primary sources, turn reviewed examples into writing guides and connect assistants to working tools through MCP.',
        proofLabel: 'See research systems →',
        proofHref: '#smaller-companies',
      },
    ],
    experience: [
      {
        org: 'Samsung · Home Appliances',
        role: 'Sales Operations Support Intern',
        period: '2025',
        impact:
          'I combined AVC/GfK data with internal sales records to identify a gap in 550–600 L refrigerators in South China. Two reports reached regional managers. I also audited price deviations above 40% and used Power Query to halve weekly reporting time from about two hours to one.',
      },
      {
        org: 'Quantitative Investment Firm',
        role: 'AI Brand Strategy Intern',
        period: '2026',
        impact:
          'I compared 60 AI answers across 12 prompts and five platforms, interviewed employees and built a prototype to help candidates weigh their options.',
      },
      {
        org: 'Avia Games',
        role: 'Business Development Intern',
        period: '2024–2025',
        impact:
          'I organized 710+ quotes by location and venue features. During the project, negotiation success rose from about 30% to 50% and average exclusive booking costs fell by about 20%.',
      },
    ],
    alsoBuilt: [
      {
        name: 'YUYE (Personal Finance App)',
        detail:
          'Private multi-currency ledger, dynamic monthly budget envelopes, and prepaid-entitlement tracker on Cloudflare Pages + D1, with a ChatGPT MCP server supporting preview-and-confirm write operations.',
        href: null,
      },
      {
        name: 'USAspending Federal IT Account Prioritization',
        detail:
          'Public $188B civilian IT obligations study using ordered Boolean posture rules, incumbent concentration sensitivity, and 24-month contract end-date screening.',
        href: 'https://github.com/gabriel232ch/usaspending-federal-it-account-prioritization',
      },
      {
        name: 'gabrielchen.me + Read-Only MCP',
        detail:
          'Self-built editorial portfolio in Astro and Cloudflare Workers with interactive SVG data visualizations, llms.txt, and a live /mcp endpoint.',
        href: 'https://github.com/gabriel232ch/gabriel-portfolio',
      },
    ],
    stack: [
      {
        label: 'ANALYTICS & BI',
        value: 'PostgreSQL / SQL · Python · Tableau · Power BI · Excel / Power Query',
      },
      {
        label: 'AI & WEB SYSTEMS',
        value: 'AI Agent Workflows · LLM Evaluation Matrices · MCP Servers · Astro · Cloudflare Workers & D1',
      },
      {
        label: 'REMOTE & LANGUAGES',
        value: 'Bilingual English (TOEFL 105) & Mandarin · Italian (A2) · French (B1) · Renmin Univ. MIB · Bocconi Exchange',
      },
    ],
  },
  photography: {
    milan: {
      src: '/life/italy/bocconi-departments.webp',
      width: 768,
      height: 1024,
      alt: 'Looking up at the concrete canopy of Università Bocconi in Milan, with bold dark lettering reading Università Bocconi and dipartimenti/departments.',
      caption: 'Università Bocconi',
    },
    campus: {
      src: '/life/italy/bocconi-campus.webp',
      width: 3024,
      height: 4032,
      alt: 'Curved metal facades and a green lawn on the Bocconi campus in Milan.',
      caption: 'Bocconi, Milan',
    },
    venice: {
      src: '/life/italy/venice-waterfront.webp',
      width: 4032,
      height: 3024,
      alt: 'A view across the water in Venice, with a church, a bell tower and mooring posts in the foreground.',
      caption: 'Venice',
    },
    coast: {
      src: '/life/italy/coast-afternoon.webp',
      width: 3024,
      height: 4032,
      alt: 'Colourful houses above a rocky Italian beach, with swimmers and blue umbrellas beside the sea.',
    },
  },
  projects: {
    olist: {
      context: 'POSTGRESQL · PYTHON · TABLEAU · POWER BI',
      title: 'SQL Wasn’t the Hard Part. Knowing What to Ask Was.',
      samsung:
        'At Samsung I worked with large sales files in Excel and Power Query. Olist gave me a different challenge. With nine files and 1.55 million rows, which problems would I ask an operations team to tackle first?',
      learning:
        'Six markets looked risky when I pooled eight months of orders. I split them by month, then checked the delivery and review timestamps. That last check changed what I thought a low score meant.',
      highlight: 'For orders that arrived at least eight days late, 1,678 of 1,723 selected reviews came in before delivery (97.39%).',
      arrival: 'One order can appear in several tables.',
      noQuestion:
        'A join can count a purchase several times. Across 19 PostgreSQL scripts, I kept orders, items and reviews separate, checked the results in Python and exported the findings to Tableau and Power BI.',
      businessQuestion:
        'Would I still send the same six markets to the operations team?',
      shift: 'I’d start with the latest orders.',
      reflection:
        'Watches and gifts in Rio improved between the two periods. Office furniture in São Paulo slipped. I’d recheck recent orders before assigning staff, then test whether a delay notice helps customers while keeping review timing fixed.',
      cta: 'Explore the analysis →',
      href: '/work/olist-marketplace-analysis/',
    },
    chanel: {
      context: 'FINANCIAL & PRICING RESEARCH · MILAN · 2025 → NOW',
      title: 'Luxury Was Slowing. Why Did Chanel Look Different?',
      opening:
        'I started following the luxury slowdown at Bocconi in Milan. Gucci and LVMH Fashion & Leather Goods reported declines in 2025. Hermès grew. Where did Chanel fit?',
      return:
        'I compared three years of group accounts with peer disclosures, then looked at 161 handbag observations across four brands in France and the US. The accounts and the listings answer different questions.',
      resultsTitle: 'What actually recovered?',
      results:
        'Chanel reported 1.8% comparable growth in FY2025 over FY2024. Against the older FY2023 baseline, revenue reached 97.6%, operating profit 73.5% and free cash flow 70.5%.',
      recoveryTitle: 'Where did revenue return?',
      recovery:
        'Reported revenue rose in Europe and the Americas in FY2025 while Asia Pacific fell again. Retail and wholesale both grew. The group totals include fashion, beauty, watches and fine jewellery.',
      explanationsTitle: 'What can public evidence establish?',
      explanations:
        'In the August 2026 snapshot, the gap between two tiers of Chanel handbags was €3,300 in France and $3,600 in the US. Those asking prices came after the recovery. They tell us where the bags sat in the range.',
      unresolved:
        'To test a pricing explanation, I’d ask for units sold and actual selling prices by division and market for FY2024 and FY2025.',
      status: 'Sales came closer to their earlier level than profit did.',
      cta: 'Explore the research →',
      href: '/work/luxury-handbag-pricing-architecture/',
    },
    smallerCompanies: {
      context: 'AI EVALUATION · RESEARCH SYSTEMS · 2026',
      title: 'Why Do Some People Choose Smaller Companies?',
      opening:
        'At a quantitative investment firm, I spent six weeks asking how candidates learn about a smaller employer. I started by looking at what AI search told them.',
      shift:
        'An early search turned up scattered, inconsistent facts. I interviewed employees and drafted six stories. Later, I tested 12 prompts on five platforms. I marked 40 of 60 answers as acknowledging at least one information gap.',
      turn: 'From ad-hoc inquiry to reusable AI workflows.',
      research:
        'I used three reviewed drafts as examples for an AI writing guide. For the next set of company studies, I built a shared research checklist so parallel agents would collect comparable evidence.',
      status: 'The prototype lets candidates explore a choice. Its effect on their decisions remains untested.',
      cta: 'Explore the research & workflows →',
      href: '/work/why-some-people-choose-smaller-companies/',
    },
  },
  workWithMe: {
    kicker: 'CONTACT · EN / ZH',
    heading: 'Work with me',
    lede:
      'I’m open to remote analyst roles and focused projects. Send me the question you’re trying to answer and the decision it would change.',
    modes: [
      {
        label: '01 / REMOTE FULL-TIME ROLES',
        title: 'Data, Business, Commercial & AI-Enabled Analyst',
        description:
          'Marketplace & operations analytics, commercial/pricing intelligence, sales operations, and strategy roles where clear metric definitions and fast, self-directed execution matter.',
      },
      {
        label: '02 / FOCUSED REMOTE PROJECTS',
        title: 'Analytics Audits, Market Research & Agent Workflows',
        description:
          'Scoped 1–4 week engagements: SQL/KPI diagnostics, competitive pricing & financial deep-dives (EN/ZH), Tableau/Power BI reporting cleanup, or custom AI research & evaluation harnesses.',
      },
    ],
    responseNote: 'Typically reply within 24 hours · Web-safe EN & ZH resumes below (full copy on request).',
  },
  now: {
    kicker: 'THE PERSON BEHIND THE WORK',
    intro:
      'A few things I want to keep here alongside the work. A night above Florence, a concert in Hong Kong and a dog on a train.',
    items: [
      { id: 'learning', label: 'Learning', value: 'Italian' },
      { id: 'working', label: 'Working on', value: 'gabrielchen.me & YUYE finance MCP' },
      { id: 'playing', label: 'Playing', value: 'Baldur’s Gate 3' },
      {
        id: 'thinking',
        label: 'Thinking about',
        value: 'How AI agents can make rigorous business research repeatable',
      },
    ],
    personalMoments: {
      title: 'Milan and elsewhere',
      photos: [
        {
          src: '/life/italy/quiet-street.webp',
          width: 3024,
          height: 4032,
          alt: 'A narrow sunlit street between pink and yellow buildings, with plants growing along the walls.',
          caption: 'A quiet street',
        },
        {
          src: '/life/italy/fellow-passenger.jpeg',
          width: 1080,
          height: 1920,
          alt: 'A dog resting on the floor of a train carriage beside seated passengers.',
          caption: 'A fellow passenger',
        },
        {
          src: '/life/italy/gelato.jpeg',
          width: 1125,
          height: 1494,
          alt: 'A hand holding a gelato cone topped with a La Romana biscuit.',
          caption: 'Gelato',
        },
        {
          src: '/life/italy/old-town-walk.png',
          width: 1086,
          height: 1448,
          alt: 'Gabriel standing on a stone step in an old-town street, with a stone wall and cobbled lane around him.',
          caption: 'An afternoon in the old town',
        },
      ],
    },
    personalTrip: {
      place: 'Hong Kong',
      startDate: '2026-10-24',
      endDate: '2026-10-26',
      photos: [
        {
          src: '/life/hong-kong-2026/concert-full.webp',
          width: 3024,
          height: 4032,
          alt: 'A selfie in the audience at The Weeknd’s Hong Kong concert on the evening of 24 October 2026, with the stage in the background.',
          caption: 'The Weeknd live, 24 October 2026',
        },
        {
          src: '/life/hong-kong-2026/harbour-original.jpeg',
          width: 1536,
          height: 2720,
          alt: 'Looking out over Hong Kong’s illuminated skyline and harbour at night, seen from behind.',
          caption: 'Above the harbour',
        },
      ],
    },
  },
  closing: {
    message: 'I’ll keep adding things here as I go.',
    links: [
      { label: 'Email', href: 'mailto:gabrielchen060@gmail.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/wentao-chen-476155367' },
      { label: 'GitHub', href: 'https://github.com/gabriel232ch' },
      { label: 'Resume (EN)', href: '/resume/Gabriel-Chen-Resume-EN.pdf' },
      { label: 'Resume (ZH)', href: '/resume/Gabriel-Chen-Resume-ZH.pdf' },
    ],
  },
} as const;
