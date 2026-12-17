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
  dek: 'I interviewed six employees and checked 60 AI answers. Then I designed a recruiting prototype around the decisions candidates face.',
  opening:
    'Would a candidate find the firm in AI search? Over six weeks, that question kept changing. By the end, I wanted to know whether they could picture the work.',
  chapters: [
    {
      id: 'geo',
      heading: 'I first thought this was a GEO problem',
      questionBefore: 'Would an AI assistant mention the firm when a candidate asked where to work?',
      evidenceOrProblem: 'I ran an exploratory prompt test to see how AI described the employer and which sources it used.',
      reframe: 'Could I verify the description myself?',
      body: [
        'The goal of generative engine optimization (GEO) was visibility. But even a prominent mention was of little help if a reader had no way to check the details.',
      ],
      archiveHref: `${timelineUrl}#early-inquiry-geo-and-information-quality`,
    },
    {
      id: 'source-truth',
      heading: 'Which facts could a candidate verify?',
      questionBefore: 'If the assistant gave two different answers, where could a candidate settle the question?',
      evidenceOrProblem: 'The available company information was scattered. Some sources disagreed.',
      reframe: 'Which facts mattered enough to affect someone’s decision to apply?',
      body: [
        'I began organizing a source of truth for the role. This gave me a way to separate gaps in public information from claims that needed checking against the original material.',
      ],
      archiveHref: `${timelineUrl}#early-inquiry-geo-and-information-quality`,
    },
    {
      id: 'positioning',
      heading: 'What drew people to a smaller firm?',
      questionBefore: 'What made someone consider a role at a less familiar company?',
      evidenceOrProblem: 'I combined employee interviews with comparative research on smaller organizations. My website review covered 71 pages across five employers.',
      reframe: 'What could an outsider actually see?',
      body: [
        'I interviewed six people about what they wanted to know before joining. In parallel, I looked for concrete examples of other firms showing the work their teams do.',
      ],
      archiveHref: smallCompanyResearchUrl,
    },
    {
      id: 'reality',
      heading: 'What a candidate can inspect',
      questionBefore: 'What would count as evidence of a strong team?',
      evidenceOrProblem: 'In the cases I reviewed, a candidate could inspect technical work, research output or the way a team organized its work.',
      reframe: 'What did employees wish they had seen before applying?',
      body: [
        'I used those examples to guide my search for evidence. A technical team, for instance, can let a candidate read the research it has published.',
      ],
      archiveHref: smallCompanyResearchUrl,
    },
    {
      id: 'information-gap',
      heading: 'What employees wished they had known',
      questionBefore: 'Which questions were hard to answer from outside?',
      evidenceOrProblem: 'Employees recalled uncertainty about role expectations, working habits and how projects moved forward.',
      reframe: 'How quickly could a reader find the part of a story that answered their question?',
      body: [
        'The six interviews gave me concrete topics. I could write about the experience of changing fields or getting a research idea tested.',
      ],
    },
    {
      id: 'query',
      heading: 'Put the question first',
      questionBefore: 'How would someone considering a career change find the relevant part of an interview?',
      evidenceOrProblem: 'A profile organized by employee name makes the reader guess who faced a similar choice.',
      reframe: 'What would an AI assistant tell someone asking the same question?',
      body: [
        'I used a consistent order for six stories. Candidate Query → Direct Answer → Employee Evidence → Full Story.',
        'A reader can start with a question about changing fields, read the short answer and follow it to the experience behind it.',
      ],
      archiveHref: methodUrl,
    },
    {
      id: 'evaluation',
      heading: 'What did the answers leave out?',
      questionBefore: 'When a candidate asked about the firm, what did the answer cite, omit or leave unresolved?',
      evidenceOrProblem: 'With six story drafts ready, I built a comparison of model answers to candidate questions.',
      reframe: 'How could a candidate get to the original evidence in a few steps?',
      body: [
        'The initial exploration and this later check were separate research moments. Here I recorded one answer for each of 12 prompts across five platforms.',
        'Model versions and search settings varied. The counts below describe that run, not repeated independent trials.',
      ],
      archiveHref: evaluationUrl,
    },
    {
      id: 'case-studies',
      heading: 'How other employers showed their work',
      questionBefore: 'Where did candidates have to look for evidence?',
      evidenceOrProblem: 'In a five-case study, I looked for evidence beyond recruiting pages. Technical articles, open-source projects and operating documents all showed different parts of the work.',
      reframe: 'Which piece of evidence would be useful at the point of a decision?',
      body: [
        'I compared the paths to a source. A useful document can still be hard to find from the careers page, and an older one can describe a process that has since changed.',
      ],
      archiveHref: caseStudyUrl,
    },
    {
      id: 'decision-support',
      heading: 'Let candidates judge the fit',
      questionBefore: 'Would a prospective researcher know how an idea moves into practice?',
      evidenceOrProblem: 'A general claim about the culture leaves out who tests an idea, who reviews it and what happens if it fails.',
      reframe: 'What if the first screen asked about a choice the reader was already making?',
      body: [
        'I used career changes and the path from research to implementation as entry points. Each asks for a different kind of employee experience.',
      ],
      archiveHref: `${caseStudyUrl}#working-model`,
    },
    {
      id: 'crossroads',
      heading: 'A nine-page prototype',
      questionBefore: 'How would a career changer enter the site?',
      evidenceOrProblem: 'I designed a homepage, topic pages and employee stories around choices a candidate might recognize.',
      reframe: 'Can a candidate explain the role in their own words after reading?',
      body: [
        'My interactive prototype lets the reader pick a situation, open a related question and follow a concise answer into a story. I kept the short answer and the source together so a reader could stop or go deeper.',
      ],
    },
  ] satisfies readonly InquiryChapter[],
  transitions: [
    {
      id: 'first-landing-page',
      afterChapterId: 'evaluation',
      heading: 'The first design grouped questions by topic',
      body: [
        'The first landing page connected questions to answers and full stories. It still left the candidate to choose a topic without knowing which would help them decide.',
      ],
    },
  ] satisfies readonly InquiryTransition[],
  systemizationNodes: [
    {
      id: 'golden-samples-to-system',
      afterChapterId: 'query',
      heading: 'What I taught the writing assistant',
      body: [
        'The first draft took me roughly 2–3 hours of iteration. The next two took about 20–30 minutes each in the same session.',
        'I used those three reviewed pieces as reference examples, or Golden Samples. I turned recurring editorial decisions into a guide for selecting material, drafting and checking the result.',
        'I built a board to separate drafting from approval. If an interview lacked the detail to support a claim, an editor could request a follow-up before signing off.',
      ],
      archiveHref:
        `${PUBLIC_RESEARCH_ARCHIVE_URL}/blob/main/methods/golden_samples_to_reusable_system.md`,
    },
    {
      id: 'manual-cases-to-harness',
      afterChapterId: 'case-studies',
      heading: 'How I compared parallel research',
      body: [
        'The first case took about a day. The next two took about half a day each. I spent most of another day writing a shared research protocol.',
        'I gave separate agents the same questions and evidence requirements. The last two cases ran in parallel in a little over an hour. These are approximate timings, not a formal speedup measurement.',
        'The shared format let me compare each claim with its source across cases.',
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
          'The firm appeared in 7 of 30 answers to questions that left it unnamed.',
        scope:
          'Six mentions came during discovery. The seventh gave context during consideration.',
        archiveHref: evaluationUrl,
      },
      {
        count: 13, total: 60,
        observation:
          '13 of 60 answers linked to an official company source.',
        scope:
          'I counted links separately from checking whether a claim was accurate.',
        archiveHref: evaluationUrl,
      },
      {
        count: 40, total: 60,
        observation:
          '40 of 60 answers acknowledged at least one gap in the available information.',
        scope:
          'I recorded a note for each gap. A second reviewer could check inter-rater agreement in a repeat study.',
        archiveHref: evaluationUrl,
      },
    ] satisfies readonly InquiryFinding[],
  },
  currentSynthesis:
    'The information asymmetry here is simple. Employees know how a team works. Applicants see a job description. I designed for mutual selection by giving applicants concrete examples they could use to assess the fit.',
  currentDesign:
    'I completed the prototype for internal review. My next test would compare it with the original page and score how accurately readers explain the job, which sources they use and what questions remain.',
  closing: 'The most useful question so far has been what a reader can verify on their own.',
  evidenceLinks: [
    { label: 'Project timeline', href: timelineUrl },
    { label: 'Earlier smaller-company research', href: smallCompanyResearchUrl },
    { label: 'Content process', href: `${PUBLIC_RESEARCH_ARCHIVE_URL}/blob/main/methods/golden_samples_to_reusable_system.md` },
    { label: 'Evaluation design', href: evaluationUrl },
    { label: 'Five-case synthesis', href: caseStudyUrl },
    { label: 'Case-study research protocol', href: `${PUBLIC_RESEARCH_ARCHIVE_URL}/blob/main/methods/manual_cases_to_research_harness.md` },
  ],
} as const;
