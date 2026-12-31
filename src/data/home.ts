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
    eyebrow: 'AI PRODUCT DEVELOPMENT · EN / ZH',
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
        impact: [
          'I identified a gap in Samsung’s South China refrigerator lineup. The HQ lead shared my two reports with regional general managers for business reviews.',
          'Each week I reviewed 4–5 transactions where the sale price differed from the recommended retail price by over 40%. I traced them to stores and sales reps and checked for subsidies, display units and promotions on older models. After reviewing my recommendations, management agreed to tighten oversight and avoid blanket commission cuts.',
          'I tracked regional dealers’ weekly and monthly sales targets. For VP-level reviews, I summarized why dealers missed targets and what support they needed from HQ.',
          'With Power Query, I streamlined how I cleaned, matched and summarized data for four channels’ weekly reports. That cut my prep time from about two hours to one per run.',
        ],
      },
      {
        org: 'Quantitative Investment Firm',
        role: 'AI Brand Strategy Intern',
        period: '2026',
        impact:
          'Built an internal content generation and competitor monitoring Agent prototype with versioned Skills, Golden Samples, deterministic fact guardrails, rubric-based auto-revision, multi-model API switching, and weekly 13-source competitor briefs. Also interviewed six employees, designed a nine-page recruiting prototype, and evaluated 60 AI answers across five platforms.',
      },
      {
        org: 'Avia Games',
        role: 'Business Development Intern',
        period: '2024–2025',
        impact:
          'I contacted 650+ venues, visited 60+ and helped arrange shoots at over 70. I used 710+ quotes and partnership records to compare similar venues and negotiate off-peak bookings.',
      },
    ],
    alsoBuilt: [
      {
        name: 'YUYE (Personal Finance App)',
        detail:
          'Private multi-currency ledger, dynamic monthly budget envelopes, and prepaid-entitlement tracker on Cloudflare Pages + D1, with an MCP server supporting preview-and-confirm write operations.',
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
        value: 'AI Agent Workflows · Model evaluation · Codex · MCP · GitHub · Linear · Cloudflare',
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
      title: 'The eight-month total hid what changed each month.',
      samsung:
        'I worked through nine tables and 1.55 million records with 19 PostgreSQL scripts, then checked the results in Python. The question was practical: with limited capacity, what should operations fix first?',
      learning:
        'Eight-month totals flagged six high-risk markets. Month by month, they split. Watches & gifts in Rio averaged above 95% on time from April to August, while office furniture in São Paulo slipped.',
      highlight: 'For orders 8+ days late, 1,678 of 1,723 selected reviews (97.39%) were submitted before delivery.',
      arrival: 'One order can hold several items, so a careless table join counts it more than once.',
      noQuestion:
        'I kept orders, items, and reviews separate across the 19 scripts, then sent the checked numbers to Tableau and Power BI.',
      businessQuestion:
        'What I would do next',
      shift: 'Rank markets by recent months, not by the eight-month total.',
      reflection:
        'Check whether Rio really recovered or just started promising later dates. Move capacity to the markets that are slipping. Test delay alerts and review timing separately.',
      cta: 'Explore the analysis →',
      href: '/work/olist-marketplace-analysis/',
    },
    chanel: {
      context: 'FINANCIAL & PRICING RESEARCH · MILAN · 2025 → NOW',
      title: 'Where Chanel actually stood in the slowdown',
      opening:
        'In FY2025, sales fell at Gucci and LVMH Fashion & Leather Goods while Hermès kept growing. Chanel returned to growth. I compared its accounts with 161 handbag prices from four brands in France and the US.',
      return:
        'The accounts show how complete the recovery was. The August 2026 prices show where Chanel sits against its rivals. They answer different questions.',
      resultsTitle: 'Sales came back faster than profit',
      results:
        'Chanel reported 1.8% comparable growth in FY2025. Against FY2023, revenue was back to 97.6%, but operating profit was at 73.5% and free cash flow at 70.5%.',
      recoveryTitle: 'Regional split and multi-category scope',
      recovery:
        'Europe and the Americas drove the revenue gains while Asia Pacific fell again. Retail and wholesale both rose. These totals cover fashion, beauty, watches, and fine jewellery, not just handbags.',
      explanationsTitle: 'Can list prices explain the rebound?',
      explanations:
        'In August 2026, the gap between Chanel’s pre-icon and icon bags was €3,300 in France and $3,600 in the US. Those prices came after the recovery, so they show how the range is positioned, not what customers paid in FY2025.',
      unresolved:
        'To go further I would need Chanel’s internal data: units and actual selling prices by division, and costs by store age. That would separate price rises, beauty sales, and the cost of new boutiques.',
      status: 'Top-line recovered faster than operating profit or cash flow.',
      cta: 'Explore the research →',
      href: '/work/luxury-handbag-pricing-architecture/',
    },
    smallerCompanies: {
      context: 'AI EVALUATION · RESEARCH SYSTEMS · 2026',
      title: 'From “does AI mention us?” to “can people check it?”',
      opening:
        'A quantitative investment firm wanted to know whether AI mentions it to job seekers. Early checks showed a bigger problem: the answers were scattered and contradicted each other.',
      shift:
        'Six employees told me what they had wanted to know before joining. I then put 12 questions to five AI platforms. In 40 of 60 answers, the AI said information was missing. Only 13 cited an official source.',
      turn: 'From ad-hoc inquiry to reusable AI workflows.',
      research:
        'I turned three reviewed drafts into a reusable writing and fact-checking guide, then had several agents research other employers from one shared checklist. The findings shaped a nine-page careers site prototype organized around the choices candidates face.',
      status: 'Next test: compare the prototype against the original page to measure whether readers describe the role accurately.',
      cta: 'Explore the research & workflows →',
      href: '/work/why-some-people-choose-smaller-companies/',
    },
  },
  now: {
    kicker: 'THE PERSON BEHIND THE WORK',
    intro:
      'Between builds, a few things I’m keeping up with and snapshots from Italy and Hong Kong.',
    items: [
      { id: 'learning', label: 'Learning', value: 'Italian' },
      { id: 'working', label: 'Working on', value: 'Refining AI Agent workflows and personal tools' },
      { id: 'playing', label: 'Playing', value: 'Baldur’s Gate 3' },
      {
        id: 'thinking',
        label: 'Thinking about',
        value: 'Where AI should pause and leave the call to a human',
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

export function resumeUrl(pathname: string): string {
  return pathname.startsWith('/zh/') ? HOME_STATE.profile.resumeZhUrl : HOME_STATE.profile.resumeEnUrl;
}
