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
  dek: 'I interviewed six employees, tested 60 AI answers, and studied five employers’ websites. Then I built a careers site prototype for a small company and turned the process into reusable AI workflows.',
  opening:
    'Six weeks of work began with a simple question: does the firm show up in AI search? It soon became a more useful one: can candidates check what the job is really like?',
  chapters: [
    {
      id: 'geo',
      heading: 'Being mentioned by AI is not enough',
      questionBefore: 'Does an AI assistant mention the firm when candidates ask where to work?',
      evidenceOrProblem: 'An exploratory prompt test showed how AI described the employer and which sources it cited.',
      reframe: 'Can candidates verify those claims themselves?',
      body: [
        'Generative engine optimization (GEO) tries to get a company mentioned more often. A mention doesn’t help anyone choose a job unless they can check the details.',
      ],
      archiveHref: `${timelineUrl}#early-inquiry-geo-and-information-quality`,
    },
    {
      id: 'source-truth',
      heading: 'Getting the facts straight first',
      questionBefore: 'When AI returns conflicting claims, which source resolves the discrepancy?',
      evidenceOrProblem: 'Available company information was scattered across channels, with conflicting details.',
      reframe: 'Which facts actually move an application decision?',
      body: [
        'I put everything into one source of truth. That showed which facts were missing in public and which claims still needed checking at the source.',
      ],
      archiveHref: `${timelineUrl}#early-inquiry-geo-and-information-quality`,
    },
    {
      id: 'positioning',
      heading: 'Why people pick smaller teams',
      questionBefore: 'Why do candidates consider a less familiar organization over large brands?',
      evidenceOrProblem: 'I combined six employee interviews with comparative research on 71 web pages from five employers.',
      reframe: 'What can an outsider actually inspect?',
      body: [
        'The interviews showed what people had wanted to know before accepting an offer. The web pages showed how similar small companies present their real work.',
      ],
      archiveHref: smallCompanyResearchUrl,
    },
    {
      id: 'reality',
      heading: 'What a candidate can inspect',
      questionBefore: 'What counts as credible proof of a strong team?',
      evidenceOrProblem: 'The strongest teams I studied shared their technical work, published research, or wrote down how they operate.',
      reframe: 'What did employees wish they had seen before applying?',
      body: [
        'I followed their example and chose published research and real work that candidates can look at, not culture slogans.',
      ],
      archiveHref: smallCompanyResearchUrl,
    },
    {
      id: 'information-gap',
      heading: 'What candidates can’t see before an offer',
      questionBefore: 'Which important questions can’t be answered from outside?',
      evidenceOrProblem: 'Employees said they had been unsure about role expectations, how people work together, and how projects move forward.',
      reframe: 'How fast can readers reach the story matching their exact doubt?',
      body: [
        'Six interviews gave me concrete topics: switching fields, getting a research idea tested, and working with the team day to day.',
      ],
    },
    {
      id: 'query',
      heading: 'Starting each story from a candidate’s question',
      questionBefore: 'How does a career changer locate the relevant interview among a list of staff profiles?',
      evidenceOrProblem: 'When stories are listed by employee name, readers have to guess who faced a choice like theirs.',
      reframe: 'How do AI assistants answer the same questions?',
      body: [
        'All six stories adopted one scannable structure: Candidate Query → Direct Answer → Employee Evidence → Full Story.',
        'Readers start from their own question, get a short answer, and read the full story if they want more.',
      ],
      archiveHref: methodUrl,
    },
    {
      id: 'evaluation',
      heading: 'What 60 AI answers left out',
      questionBefore: 'When candidates ask AI about the firm, what does it cite, and what does it leave out?',
      evidenceOrProblem: 'Once I had six story drafts, I checked how AI platforms answered the questions candidates ask.',
      reframe: 'How can candidates reach the original source quickly?',
      body: [
        'I did this later, after the drafts were written: 12 prompts across five platforms, with one answer recorded for each.',
        'Models and search settings differed by platform. The counts below come from a single run, not repeated independent trials.',
      ],
      archiveHref: evaluationUrl,
    },
    {
      id: 'case-studies',
      heading: 'Where other employers keep their best evidence',
      questionBefore: 'Where on a company’s site is the real proof?',
      evidenceOrProblem: 'In a five-case study, I looked past careers pages to technical posts, open-source projects, and company handbooks.',
      reframe: 'Which proof point matters most at the decision moment?',
      body: [
        'The best material was often far from the careers page, or described ways of working that were out of date.',
      ],
      archiveHref: caseStudyUrl,
    },
    {
      id: 'decision-support',
      heading: 'Helping both sides decide',
      questionBefore: 'Can a researcher tell how an idea gets into real use here?',
      evidenceOrProblem: 'General talk about culture doesn’t say who tests an idea, who reviews it, or what happens when it fails.',
      reframe: 'What if the first screen started from the reader’s own choice?',
      body: [
        'The prototype starts from choices such as changing careers or moving from research to practice, and links each one to an employee’s experience.',
      ],
      archiveHref: `${caseStudyUrl}#working-model`,
    },
    {
      id: 'crossroads',
      heading: 'A nine-page careers site prototype',
      questionBefore: 'What should a career changer see first?',
      evidenceOrProblem: 'I built a homepage, topic pages, and employee stories around choices candidates will recognize.',
      reframe: 'Can readers explain the role accurately in their own words afterward?',
      body: [
        'In the interactive prototype, readers pick their situation and see a short answer. To check it or learn more, they open the employee’s full story.',
      ],
    },
  ] satisfies readonly InquiryChapter[],
  transitions: [
    {
      id: 'first-landing-page',
      afterChapterId: 'evaluation',
      heading: 'What was wrong with the first draft',
      body: [
        'The first landing page linked questions to answers and full stories, but candidates still had to guess which topic applied to them.',
      ],
    },
  ] satisfies readonly InquiryTransition[],
  systemizationNodes: [
    {
      id: 'golden-samples-to-system',
      afterChapterId: 'query',
      heading: 'Turning good drafts into a writing guide',
      body: [
        'Drafting time dropped from roughly 2–3 hours on the first piece to 20–30 minutes each for the next two within the same session.',
        'I used three reviewed pieces as Golden Samples and turned what worked into a guide for choosing topics, writing, and checking facts.',
        'A review board keeps writing and approval apart. Editors can send an unsupported claim back for another interview.',
      ],
      archiveHref:
        `${PUBLIC_RESEARCH_ARCHIVE_URL}/blob/main/methods/golden_samples_to_reusable_system.md`,
    },
    {
      id: 'manual-cases-to-harness',
      afterChapterId: 'case-studies',
      heading: 'From manual research to agents working in parallel',
      body: [
        'The first company took me about a day, and the next two half a day each. I then spent nearly a day writing down a shared method.',
        'With the same prompts and standards, parallel agents finished the last two in just over an hour. These times are approximate, not a formal speedup measurement.',
        'Because every report had the same structure, I could trace each claim about all five employers to its source.',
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
          'The firm appeared in 7 of 30 answers when the question didn’t name it.',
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
          '40 of 60 answers said outright that some information was missing.',
        scope:
          'Each gap was coded with a note; repeat runs should add a second reviewer for inter-rater reliability.',
        archiveHref: evaluationUrl,
      },
    ] satisfies readonly InquiryFinding[],
  },
  currentSynthesis:
    'The core problem is information asymmetry: employees know how the team works, while applicants see only a job description. Good mutual selection needs concrete examples that candidates can check for themselves.',
  currentDesign:
    'The interactive prototype is ready for internal review. The next test compares it with the original page: how accurately readers explain the role, which sources they cite, and what they are still unsure about.',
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
