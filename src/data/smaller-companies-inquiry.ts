export const PUBLIC_RESEARCH_ARCHIVE_URL =
  'https://github.com/gabriel232ch/candidate-information-research';

export interface InquiryChapter {
  id: string;
  heading: string;
  questionBefore: string;
  evidenceOrProblem: string;
  reframe: string;
  body: readonly string[];
  archiveHref?: string;
}

export interface InquiryTransition {
  id: string;
  afterChapterId: string;
  heading: string;
  body: readonly string[];
}

export interface SystemizationNode {
  id: string;
  afterChapterId: string;
  heading: string;
  body: readonly string[];
  archiveHref: string;
}

export interface InquiryFinding {
  count: number;
  total: number;
  observation: string;
  scope: string;
  archiveHref: string;
}

const timelineUrl = `${PUBLIC_RESEARCH_ARCHIVE_URL}/blob/main/PROJECT_TIMELINE.md`;
const methodUrl = `${PUBLIC_RESEARCH_ARCHIVE_URL}/blob/main/METHOD_EVOLUTION.md`;
const smallCompanyResearchUrl =
  `${PUBLIC_RESEARCH_ARCHIVE_URL}/blob/main/research/01_smaller_high_impact_companies/public_synthesis.md`;
const caseStudyUrl =
  `${PUBLIC_RESEARCH_ARCHIVE_URL}/blob/main/research/02_employer_brand_case_studies/cross_case_synthesis.md`;
const evaluationUrl =
  `${PUBLIC_RESEARCH_ARCHIVE_URL}/blob/main/methods/evaluation_design.md`;

export const SMALLER_COMPANIES_INQUIRY = {
  title: 'Why Do Some People Choose Smaller Companies?',
  dek: 'Six employee interviews, 60 cross-platform AI answers, and a five-employer benchmark—rebuilding recruiting information architecture and reusable AI workflows.',
  opening:
    'A six-week inquiry started as a visibility question—can candidates find the firm in AI search?—and reframed into a decision question: can readers verify how the work actually runs?',
  chapters: [
    {
      id: 'geo',
      heading: 'Beyond pure AI visibility (GEO)',
      questionBefore: 'Does an AI assistant mention the firm when candidates ask where to work?',
      evidenceOrProblem: 'An exploratory prompt test showed how AI described the employer and which sources it cited.',
      reframe: 'Can candidates verify those claims themselves?',
      body: [
        'Generative engine optimization (GEO) targets mention frequency, yet prominent mentions do not aid career decisions without verifiable details.',
      ],
      archiveHref: `${timelineUrl}#early-inquiry-geo-and-information-quality`,
    },
    {
      id: 'source-truth',
      heading: 'Building a verifiable source of truth',
      questionBefore: 'When AI returns conflicting claims, which source resolves the discrepancy?',
      evidenceOrProblem: 'Available company information was scattered across channels, with conflicting details.',
      reframe: 'Which facts actually move an application decision?',
      body: [
        'Consolidating a single source of truth separated genuine public information gaps from claims requiring primary-source verification.',
      ],
      archiveHref: `${timelineUrl}#early-inquiry-geo-and-information-quality`,
    },
    {
      id: 'positioning',
      heading: 'What attracts talent to smaller teams',
      questionBefore: 'Why do candidates consider a less familiar organization over large brands?',
      evidenceOrProblem: 'Combined six employee interviews with comparative research across 71 website pages from five employers.',
      reframe: 'What can an outsider actually inspect?',
      body: [
        'Six interviews mapped what employees wished to know pre-offer, paired with a benchmark of how smaller peers expose real team work.',
      ],
      archiveHref: smallCompanyResearchUrl,
    },
    {
      id: 'reality',
      heading: 'What a candidate can inspect',
      questionBefore: 'What counts as credible proof of a strong team?',
      evidenceOrProblem: 'Benchmarked high-impact teams exposed technical work, published research output, or documented operating practices.',
      reframe: 'What did employees wish they had seen before applying?',
      body: [
        'These benchmarks guided evidence selection—letting candidates inspect real published research and working artifacts rather than culture slogans.',
      ],
      archiveHref: smallCompanyResearchUrl,
    },
    {
      id: 'information-gap',
      heading: 'Pre-offer information blind spots',
      questionBefore: 'Which critical questions stay opaque from the outside?',
      evidenceOrProblem: 'Employees cited uncertainty around role expectations, collaboration habits, and how projects advance.',
      reframe: 'How fast can readers reach the story matching their exact doubt?',
      body: [
        'Six interviews anchored concrete topics—switching fields, getting a research proposal tested, and daily team collaboration.',
      ],
    },
    {
      id: 'query',
      heading: 'Restructuring stories around candidate queries',
      questionBefore: 'How does a career changer locate the relevant interview among a list of staff profiles?',
      evidenceOrProblem: 'Organizing stories by employee name forces readers to guess who faced a comparable trade-off.',
      reframe: 'How do AI assistants answer the same questions?',
      body: [
        'All six stories adopted one scannable structure: Candidate Query → Direct Answer → Employee Evidence → Full Story.',
        'Readers enter through a specific decision, scan the concise answer, and drill into firsthand evidence on demand.',
      ],
      archiveHref: methodUrl,
    },
    {
      id: 'evaluation',
      heading: 'Information gaps across 60 AI answers',
      questionBefore: 'When candidates query AI about the firm, what gets cited, omitted, or left unresolved?',
      evidenceOrProblem: 'After drafting six story drafts, a later cross-platform check audited model responses to candidate prompts.',
      reframe: 'How can candidates reach primary evidence in minimal clicks?',
      body: [
        'Conducted as separate research moments later, after content drafting: one answer logged for each of 12 prompts across five platforms.',
        'Model versions and search settings varied by platform; counts below reflect that single run, not repeated independent trials.',
      ],
      archiveHref: evaluationUrl,
    },
    {
      id: 'case-studies',
      heading: 'How peer employers expose primary evidence',
      questionBefore: 'Where on company sites must candidates hunt for real proof?',
      evidenceOrProblem: 'A five-case study traced evidence beyond careers pages—technical posts, open-source repositories, and operating handbooks.',
      reframe: 'Which proof point matters most at the decision moment?',
      body: [
        'Comparing navigation paths showed strong documents are often buried far from recruiting pages or describe outdated workflows.',
      ],
      archiveHref: caseStudyUrl,
    },
    {
      id: 'decision-support',
      heading: 'Decision support for mutual selection',
      questionBefore: 'Can a prospective researcher tell how an idea moves into production?',
      evidenceOrProblem: 'Generic culture claims omit who tests an idea, who reviews it, and what happens when it fails.',
      reframe: 'What changes when the first screen starts with the reader’s active career choice?',
      body: [
        'Framing entry points around career transitions and research-to-production paths maps each choice directly to relevant employee proof.',
      ],
      archiveHref: `${caseStudyUrl}#working-model`,
    },
    {
      id: 'crossroads',
      heading: 'Nine-page interactive recruiting prototype',
      questionBefore: 'What should a career changer see first upon landing?',
      evidenceOrProblem: 'Built a homepage, topic pages, and employee stories structured around recognizable candidate trade-offs.',
      reframe: 'Can readers explain the role accurately in their own words afterward?',
      body: [
        'The interactive prototype lets readers pick a scenario, inspect a concise answer, and trace it straight to employee evidence—pairing speed with verifiability.',
      ],
    },
  ] satisfies readonly InquiryChapter[],
  transitions: [
    {
      id: 'first-landing-page',
      afterChapterId: 'evaluation',
      heading: 'Limitation of the topic-grouped first draft',
      body: [
        'The initial landing page linked questions to answers and full stories, but still forced candidates to guess which topic mattered for their own decision.',
      ],
    },
  ] satisfies readonly InquiryTransition[],
  systemizationNodes: [
    {
      id: 'golden-samples-to-system',
      afterChapterId: 'query',
      heading: 'From Golden Samples to a writing & review workflow',
      body: [
        'Drafting time dropped from roughly 2–3 hours on the first piece to 20–30 minutes each for the next two within the same session.',
        'Three reviewed pieces served as Golden Samples, codifying selection, drafting, and fact-check rules into a reusable guide.',
        'A review board separated drafting from sign-off, allowing editors to bounce unsupported claims back for follow-up interviews.',
      ],
      archiveHref:
        `${PUBLIC_RESEARCH_ARCHIVE_URL}/blob/main/methods/golden_samples_to_reusable_system.md`,
    },
    {
      id: 'manual-cases-to-harness',
      afterChapterId: 'case-studies',
      heading: 'From manual benchmarks to a parallel research protocol',
      body: [
        'Case 1 took about a day; Cases 2–3 took half a day each; nearly one day went into codifying a shared research protocol.',
        'With identical prompts and evidence criteria, parallel agents completed the final two cases in just over an hour (approximate logs, not a formal speedup measurement).',
        'Standardized outputs enabled direct claim-to-source comparison across all five employers.',
      ],
      archiveHref:
        `${PUBLIC_RESEARCH_ARCHIVE_URL}/blob/main/methods/manual_cases_to_research_harness.md`,
    },
  ] satisfies readonly SystemizationNode[],
  evaluation: {
    findings: [
      {
        count: 7, total: 30,
        observation:
          'Firm appeared in 7 of 30 unbranded discovery and consideration answers.',
        scope:
          'Six mentions in discovery prompts; one contextual mention in consideration.',
        archiveHref: evaluationUrl,
      },
      {
        count: 13, total: 60,
        observation:
          '13 of 60 answers linked to an official company source.',
        scope:
          'Link counts were logged separately from whether each claim was accurate.',
        archiveHref: evaluationUrl,
      },
      {
        count: 40, total: 60,
        observation:
          '40 of 60 answers explicitly acknowledged at least one information gap.',
        scope:
          'Each gap was coded with a note; repeat runs should add a second reviewer for inter-rater reliability.',
        archiveHref: evaluationUrl,
      },
    ] satisfies readonly InquiryFinding[],
  },
  currentSynthesis:
    'Core diagnosis: clear information asymmetry—employees know how the team works while applicants see only a job description. Designing for mutual selection requires concrete examples candidates can verify independently.',
  currentDesign:
    'Status: interactive prototype completed for internal review. Next test compares the prototype against the original page—scoring how accurately readers explain the role, which sources they cite, and which doubts remain.',
  closing: 'The most useful question so far remains what a reader can verify independently.',
  evidenceLinks: [
    { label: 'Project timeline', href: timelineUrl },
    { label: 'Earlier smaller-company research', href: smallCompanyResearchUrl },
    { label: 'Content process', href: `${PUBLIC_RESEARCH_ARCHIVE_URL}/blob/main/methods/golden_samples_to_reusable_system.md` },
    { label: 'Evaluation design', href: evaluationUrl },
    { label: 'Five-case synthesis', href: caseStudyUrl },
    { label: 'Case-study research protocol', href: `${PUBLIC_RESEARCH_ARCHIVE_URL}/blob/main/methods/manual_cases_to_research_harness.md` },
  ],
} as const;
