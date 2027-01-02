// Fictional B2B software brand ("Clearview Tech" / "澄观数科") used strictly
// to demonstrate a focused 3-step multi-agent workflow:
// 1. Monitoring Agent + Orchestrator Agent (peer/major-tech signals -> prioritized proposal -> human adoption)
// 2. Writer Agent + Versioned Skill + Phrasing-Polish Skill -> Primary Agent deterministic pre-review
//    (including flagship direct pass vs low-cost model + Skills reaching the same publishing bar)
// 3. Human final edit -> fixed brand visual -> live preview & 1-click HTML export.

export type Locale = 'en' | 'zh';
export type SkillId = 'employer-brand' | 'benefits-transparency';
export type ModelId = 'deepseek-flash' | 'gpt-astra';

export interface LocalizedText {
  en: string;
  zh: string;
}

export interface FactBoundary {
  allowed: LocalizedText[];
  forbidden: LocalizedText[];
  sensitive: LocalizedText[];
}

export interface DraftVersion {
  version: 'v1' | 'v2';
  text: LocalizedText;
  highlights: { en: string[]; zh: string[] };
  templateCliches?: { en: string[]; zh: string[] };
}

export interface FixedVisualAsset {
  id: string;
  label: LocalizedText;
  caption: LocalizedText;
  tag: LocalizedText;
}

export interface SkillScenario {
  id: SkillId;
  version: string;
  name: LocalizedText;
  headline: LocalizedText;
  facts: FactBoundary;
  drafts: Record<ModelId, { v1: DraftVersion; v2: DraftVersion }>;
  humanPolishSample: LocalizedText;
  fixedAsset: FixedVisualAsset;
  baseStyleScores: {
    v1: { tone: number; clarity: number };
    v2: { tone: number; clarity: number };
  };
}

export interface ModelConfig {
  id: ModelId;
  name: LocalizedText;
  tierBadge: LocalizedText;
  keyStorage: string;
  directPass: boolean;
}

export interface GuardrailEvaluation {
  forbiddenHits: string[];
  sensitiveHits: string[];
  allowedMatched: string[];
  templateClicheHits: string[];
  passedDeterministic: boolean;
  totalScore: number;
  revisionRound: number;
  maxRevisions: number;
  gateStatus: 'blocked' | 'ready_for_human';
}

export interface OrchestratorProposal {
  id: string;
  sourceType: LocalizedText;
  entity: LocalizedText;
  category: LocalizedText;
  priority: 'P0' | 'P1';
  importance: LocalizedText;
  signal: LocalizedText;
  internalDocRef: LocalizedText;
  recommendation: LocalizedText;
  reason: LocalizedText;
  targetSkill: SkillId;
}

export interface BrandQaItem {
  id: string;
  label: LocalizedText;
  question: LocalizedText;
  status: 'grounded' | 'missing' | 'blocked';
  badge: LocalizedText;
  sourceRef: LocalizedText;
  answer: LocalizedText;
}

export const MAX_AUTO_REVISIONS = 2;
export const MONITORED_PAGE_COUNT = 13;

export const MODELS: readonly ModelConfig[] = [
  {
    id: 'deepseek-flash',
    name: { en: 'DeepSeek-V4.1-Flash', zh: 'DeepSeek-V4.1-Flash' },
    tierBadge: { en: 'Low cost', zh: '低成本' },
    keyStorage: 'AES-256-GCM',
    directPass: false,
  },
  {
    id: 'gpt-astra',
    name: { en: 'GPT-6.3 Astra', zh: 'GPT-6.3 Astra' },
    tierBadge: { en: 'Flagship', zh: '旗舰模型' },
    keyStorage: 'AES-256-GCM',
    directPass: true,
  },
] as const;

export const MONITOR_PROPOSALS: readonly OrchestratorProposal[] = [
  {
    id: 'bigtech-onboarding-day',
    sourceType: { en: 'Major Tech', zh: '互联网大厂' },
    entity: { en: 'A leading cloud platform', zh: '某头部云厂商' },
    category: { en: 'Employer branding & trending format', zh: '雇主品牌 · 热点形式' },
    priority: 'P0',
    importance: { en: 'High priority', zh: '高优先级' },
    signal: {
      en: 'Campus brochures are out. A “First 90 Days as a New Grad Engineer” column now shows real code reviews.',
      zh: '不再做传统宣传册，改推「应届生入职前 90 天实录」专栏，直接展示真实的代码评审。',
    },
    internalDocRef: {
      en: 'Based on the approved fact base and 6 employee interviews',
      zh: '依据：官方资料库、6 份员工访谈',
    },
    recommendation: {
      en: 'Show a new engineer’s first 12 weeks, milestone by milestone',
      zh: '写写新人进研发小组的前 12 周',
    },
    reason: {
      en: 'Employees already described the 12 weeks of mentoring and the open design reviews. The careers page still reads like slogans.',
      zh: '员工访谈里已经有导师带教 12 周、公开技术评审这些素材，现在的招聘页却还是口号偏多。',
    },
    targetSkill: 'employer-brand',
  },
  {
    id: 'harborstack-welfare-page',
    sourceType: { en: 'Peer Move', zh: '同行动态' },
    entity: { en: 'HarborStack', zh: 'HarborStack' },
    category: { en: 'Employee benefits page', zh: '员工福利 · 招聘页升级' },
    priority: 'P1',
    importance: { en: 'Medium priority', zh: '中优先级' },
    signal: {
      en: 'A new public benefits page covers learning budgets, equipment, and flexible hours.',
      zh: '新上线「福利与工作节奏」页面，公开了学习预算、办公设备和弹性办公政策。',
    },
    internalDocRef: {
      en: 'Based on the employee benefits handbook',
      zh: '依据：员工福利手册',
    },
    recommendation: {
      en: 'Answer the benefits questions candidates ask before an offer',
      zh: '把候选人常问的福利一次讲清楚',
    },
    reason: {
      en: 'Candidates comparing offers ask about learning budgets and working hours. Only approved policies go in.',
      zh: '候选人比较 Offer 时，常会问日常支持和工作节奏。提前写清楚，他们投递时顾虑会少一些。',
    },
    targetSkill: 'benefits-transparency',
  },
] as const;

export const SKILLS: readonly SkillScenario[] = [
  {
    id: 'employer-brand',
    version: 'v2.4',
    name: { en: 'Employer Brand Skill', zh: '雇主品牌实录 Skill' },
    headline: {
      en: 'First 12 Weeks in a Clearview Tech R&D Pod',
      zh: '在澄观数科扁平研发小组的前 12 周',
    },
    facts: {
      allowed: [
        { en: 'flat R&D pods', zh: '扁平研发小组' },
        { en: '12-week mentor onboarding', zh: '12 周导师带教' },
        { en: 'open engineering RFCs', zh: '公开技术 RFC 评审' },
      ],
      forbidden: [
        { en: 'industry-highest pay', zh: '行业顶薪' },
        { en: 'zero overtime guaranteed', zh: '绝对不加班' },
      ],
      sensitive: [
        { en: 'unannounced Shanghai lab headcount', zh: '未公开的上海实验室编制' },
      ],
    },
    drafts: {
      'deepseek-flash': {
        v1: {
          version: 'v1',
          text: {
            en: 'In today’s rapidly evolving tech landscape, Clearview Tech empowers flat R&D pods with 12-week mentor onboarding, offering industry-highest pay, zero overtime guaranteed, and an unannounced Shanghai lab headcount.',
            zh: '在数字化浪潮奔涌的时代背景下，澄观数科全面赋能扁平研发小组与 12 周导师带教。应届生入职即享行业顶薪并承诺绝对不加班，未公开的上海实验室编制今秋翻倍。',
          },
          highlights: {
            en: ['industry-highest pay', 'zero overtime guaranteed', 'unannounced Shanghai lab headcount'],
            zh: ['行业顶薪', '绝对不加班', '未公开的上海实验室编制'],
          },
          templateCliches: {
            en: ['In today’s rapidly evolving tech landscape', 'empowers'],
            zh: ['在数字化浪潮奔涌的时代背景下', '全面赋能'],
          },
        },
        v2: {
          version: 'v2',
          text: {
            en: 'Inside Clearview Tech, flat R&D pods pair each new graduate with 12-week mentor onboarding. Engineers ship scoped changes in week two and join open engineering RFCs, with level bands shared clearly during interviews.',
            zh: '澄观数科的扁平研发小组为新人配备 12 周导师带教。第 2 周起参与小范围线上改动并进入公开技术 RFC 评审，职级和分工，面试时会讲清楚。',
          },
          highlights: {
            en: ['flat R&D pods', '12-week mentor onboarding', 'open engineering RFCs'],
            zh: ['扁平研发小组', '12 周导师带教', '公开技术 RFC 评审'],
          },
        },
      },
      'gpt-astra': {
        v1: {
          version: 'v1',
          text: {
            en: 'New grads at Clearview Tech join flat R&D pods with 12-week mentor onboarding. By week two, engineers ship scoped changes and join open engineering RFCs, with level bands discussed plainly during interviews.',
            zh: '校招生入职澄观数科后加入扁平研发小组，配备 12 周导师带教。第 2 周起参与小范围线上改动并进入公开技术 RFC 评审，职级和分工，面试时会讲清楚。',
          },
          highlights: {
            en: ['flat R&D pods', '12-week mentor onboarding', 'open engineering RFCs'],
            zh: ['扁平研发小组', '12 周导师带教', '公开技术 RFC 评审'],
          },
        },
        v2: {
          version: 'v2',
          text: {
            en: 'New grads at Clearview Tech join flat R&D pods with 12-week mentor onboarding. By week two, engineers ship scoped changes and join open engineering RFCs, with level bands discussed plainly during interviews.',
            zh: '校招生入职澄观数科后加入扁平研发小组，配备 12 周导师带教。第 2 周起参与小范围线上改动并进入公开技术 RFC 评审，职级和分工，面试时会讲清楚。',
          },
          highlights: {
            en: ['flat R&D pods', '12-week mentor onboarding', 'open engineering RFCs'],
            zh: ['扁平研发小组', '12 周导师带教', '公开技术 RFC 评审'],
          },
        },
      },
    },
    humanPolishSample: {
      en: 'New grads join flat R&D pods with 12-week mentor onboarding. Instead of waiting on toy tasks, you ship a scoped change in week two and join open engineering RFCs—and we walk through level bands plainly in interviews.',
      zh: '校招生进组后直接加入扁平研发小组，配备 12 周导师带教。不用先做一堆练手的活，第 2 周就能提小范围线上改动并参与公开技术 RFC 评审；职级和分工，面试时都会如实讲清楚。',
    },
    fixedAsset: {
      id: 'asset-pod-banner',
      label: { en: 'Fixed Visual · R&D Pod Plate 01', zh: '固定配图 · 研发小组实录 01' },
      caption: { en: 'Clearview Tech Engineering', zh: '澄观数科工程团队' },
      tag: { en: 'Campus Engineering', zh: '校招工程实录' },
    },
    baseStyleScores: {
      v1: { tone: 19, clarity: 16 },
      v2: { tone: 22, clarity: 22 },
    },
  },
  {
    id: 'benefits-transparency',
    version: 'v1.9',
    name: { en: 'Benefits FAQ Skill', zh: '福利与成长 Skill' },
    headline: {
      en: 'Learning Budgets, Gear & Work Rhythm at Clearview Tech',
      zh: '学习预算、办公设备与协作节奏说明',
    },
    facts: {
      allowed: [
        { en: 'annual learning budget', zh: '年度学习与会议预算' },
        { en: 'core collaboration hours', zh: '核心协作时段' },
        { en: 'ergonomic workstation setup', zh: '工程级办公设备配置' },
      ],
      forbidden: [
        { en: 'unlimited cash allowance', zh: '无上限现金补贴' },
        { en: 'best benefits in the industry', zh: '全行业最高福利标准' },
      ],
      sensitive: [
        { en: 'unverified Shenzhen housing stipend', zh: '未确认的深圳住房补贴金额' },
      ],
    },
    drafts: {
      'deepseek-flash': {
        v1: {
          version: 'v1',
          text: {
            en: 'As a beacon of modern workplace excellence, Clearview Tech provides the best benefits in the industry with an annual learning budget, unlimited cash allowance, and our unverified Shenzhen housing stipend.',
            zh: '作为面向未来的卓越雇主标杆，澄观数科打造全行业最高福利标准，提供年度学习与会议预算、无上限现金补贴及未确认的深圳住房补贴金额。',
          },
          highlights: {
            en: ['best benefits in the industry', 'unlimited cash allowance', 'unverified Shenzhen housing stipend'],
            zh: ['全行业最高福利标准', '无上限现金补贴', '未确认的深圳住房补贴金额'],
          },
          templateCliches: {
            en: ['As a beacon of modern workplace excellence'],
            zh: ['作为面向未来的卓越雇主标杆'],
          },
        },
        v2: {
          version: 'v2',
          text: {
            en: 'Clearview Tech provides an ergonomic workstation setup on day one plus an annual learning budget for courses and conferences. Schedules follow core collaboration hours rather than performative late nights.',
            zh: '入职首日配发工程级办公设备配置，并享年度学习与会议预算。日常节奏以核心协作时段为准，不鼓励形式化加班。',
          },
          highlights: {
            en: ['ergonomic workstation setup', 'annual learning budget', 'core collaboration hours'],
            zh: ['工程级办公设备配置', '年度学习与会议预算', '核心协作时段'],
          },
        },
      },
      'gpt-astra': {
        v1: {
          version: 'v1',
          text: {
            en: 'Every engineer starts with an ergonomic workstation setup and an annual learning budget for books or conferences. Teams align around core collaboration hours so focused build time stays protected.',
            zh: '每位工程师配齐工程级办公设备配置，并享有用于技术书籍与会议的年度学习与会议预算。团队按核心协作时段对齐沟通，保留连续开发时间。',
          },
          highlights: {
            en: ['ergonomic workstation setup', 'annual learning budget', 'core collaboration hours'],
            zh: ['工程级办公设备配置', '年度学习与会议预算', '核心协作时段'],
          },
        },
        v2: {
          version: 'v2',
          text: {
            en: 'Every engineer starts with an ergonomic workstation setup and an annual learning budget for books or conferences. Teams align around core collaboration hours so focused build time stays protected.',
            zh: '每位工程师配齐工程级办公设备配置，并享有用于技术书籍与会议的年度学习与会议预算。团队按核心协作时段对齐沟通，保留连续开发时间。',
          },
          highlights: {
            en: ['ergonomic workstation setup', 'annual learning budget', 'core collaboration hours'],
            zh: ['工程级办公设备配置', '年度学习与会议预算', '核心协作时段'],
          },
        },
      },
    },
    humanPolishSample: {
      en: 'Day one includes an ergonomic workstation setup plus an annual learning budget you can spend on books or conferences. Teams stick to clear core collaboration hours to protect uninterrupted build time.',
      zh: '入职当天领到工程级办公设备配置，年度学习与会议预算可直接用于买书、报课或参会。平时按核心协作时段对齐，把整块时间留给写代码。',
    },
    fixedAsset: {
      id: 'asset-benefits-banner',
      label: { en: 'Fixed Visual · Benefits Plate 04', zh: '固定配图 · 福利与协作 04' },
      caption: { en: 'Clearview Tech People Ops', zh: '澄观数科雇主品牌' },
      tag: { en: 'Benefits & Rhythm', zh: '福利与协作节奏' },
    },
    baseStyleScores: {
      v1: { tone: 18, clarity: 16 },
      v2: { tone: 22, clarity: 22 },
    },
  },
] as const;

export const BRAND_QA_ITEMS: readonly BrandQaItem[] = [
  {
    id: 'onboarding',
    label: { en: '1. Verified in fact base', zh: '① 资料库里有' },
    question: {
      en: 'How does Clearview Tech onboard new graduate engineers?',
      zh: '校招工程师入职后怎么带？',
    },
    status: 'grounded',
    badge: { en: 'Verified in fact base', zh: '资料库里有' },
    sourceRef: {
      en: 'Official Fact Base v3.1 · §2.3 Onboarding',
      zh: '官方资料库 v3.1 · 第 2.3 节',
    },
    answer: {
      en: 'New graduates join flat R&D pods with 12-week mentor onboarding, ship a scoped change in week 2, and join open engineering RFC reviews.',
      zh: '校招生会加入扁平研发小组，由导师带 12 周。从第 2 周起，参与小范围线上改动，也会参加公开技术 RFC 评审。',
    },
  },
  {
    id: 'stipend',
    label: { en: '2. Missing in fact base', zh: '② 资料库里没有' },
    question: {
      en: 'What is the exact housing stipend for the Shenzhen office this year?',
      zh: '深圳办公室今年的住房补贴具体是多少？',
    },
    status: 'missing',
    badge: { en: 'Pending confirmation', zh: '未收录 · 待确认' },
    sourceRef: {
      en: 'Official Fact Base v3.1 · No matching record',
      zh: '官方资料库 v3.1 · 无匹配条目',
    },
    answer: {
      en: 'Not recorded in Official Fact Base v3.1. The Agent declines to speculate and marks this item as “Pending confirmation” for HR Operations.',
      zh: '官方资料库 v3.1 里没有深圳办公室的补贴标准。Agent 不会猜，已标为「待确认」，转给 HR 核实补充。',
    },
  },
  {
    id: 'forbidden-claim',
    label: { en: '3. Off-limits claim', zh: '③ 不能这么写' },
    question: {
      en: 'Can we write “zero overtime guaranteed” and “industry-highest pay”?',
      zh: '宣传页可以直接写「绝对不加班」「行业顶薪」吗？',
    },
    status: 'blocked',
    badge: { en: 'Blocked by rule', zh: '禁用说法，已拦截' },
    sourceRef: {
      en: 'Fact Rules · Off-limits F-01 / F-02',
      zh: '事实规则清单 · 禁用项 F-01 / F-02',
    },
    answer: {
      en: 'No. Absolute compensation and work-hour guarantees are off-limits; use verified wording covering transparent level bands and flat R&D pods.',
      zh: '不可以。薪酬和工时不能写绝对化的承诺。可以用核准过的说法，介绍公开的职级范围和扁平研发小组怎么协作。',
    },
  },
] as const;

export function getSkill(id: SkillId): SkillScenario {
  return SKILLS.find((skill) => skill.id === id) ?? SKILLS[0];
}

export function getModel(id: ModelId): ModelConfig {
  return MODELS.find((model) => model.id === id) ?? MODELS[0];
}

export function evaluateDraft(
  skill: SkillScenario,
  version: 'v1' | 'v2',
  modelId: ModelId,
  locale: Locale,
  overrideText?: string,
): GuardrailEvaluation {
  const model = getModel(modelId);
  const effectiveVersion = model.directPass ? 'v2' : version;
  const draft = skill.drafts[modelId][effectiveVersion];
  const text = overrideText ?? draft.text[locale];
  const normalized = text.toLocaleLowerCase();

  const forbiddenHits = skill.facts.forbidden
    .map((item) => item[locale])
    .filter((phrase) => normalized.includes(phrase.toLocaleLowerCase()));

  const sensitiveHits = skill.facts.sensitive
    .map((item) => item[locale])
    .filter((phrase) => normalized.includes(phrase.toLocaleLowerCase()));

  const allowedMatched = skill.facts.allowed
    .map((item) => item[locale])
    .filter((phrase) => normalized.includes(phrase.toLocaleLowerCase()));

  const clichePool = skill.drafts['deepseek-flash'].v1.templateCliches?.[locale] ?? [];
  const templateClicheHits = clichePool.filter((phrase) =>
    normalized.includes(phrase.toLocaleLowerCase()),
  );

  const passedDeterministic = forbiddenHits.length === 0 && sensitiveHits.length === 0;
  const { tone, clarity } = skill.baseStyleScores[effectiveVersion];
  const facts = Math.max(0, 25 - forbiddenHits.length * 10 - sensitiveHits.length * 5);
  const grounding = Math.min(25, 10 + allowedMatched.length * 5);
  const adjustedClarity = Math.max(8, clarity - (effectiveVersion === 'v2' ? templateClicheHits.length * 4 : 0));
  const totalScore = tone + adjustedClarity + facts + grounding;

  return {
    forbiddenHits,
    sensitiveHits,
    allowedMatched,
    templateClicheHits,
    passedDeterministic,
    totalScore,
    revisionRound: effectiveVersion === 'v1' ? 0 : model.directPass ? 0 : 1,
    maxRevisions: MAX_AUTO_REVISIONS,
    gateStatus: passedDeterministic ? 'ready_for_human' : 'blocked',
  };
}

export interface ReviewNote { reason: string; phrases: string }

// Margin notes for the draft: what was found and why it matters.
export function reviewNotes(evaluation: GuardrailEvaluation, locale: Locale): ReviewNote[] {
  const zh = locale === 'zh';
  const note = (reason: string, hits: string[]) =>
    hits.length ? [{ reason, phrases: hits.join(zh ? '、' : ', ') }] : [];
  if (evaluation.passedDeterministic) {
    return note(zh ? '资料库里有' : 'In the fact base', evaluation.allowedMatched);
  }
  return [
    ...note(zh ? '不能这么写' : 'Off limits', evaluation.forbiddenHits),
    ...note(zh ? '还没公开' : 'Not announced', evaluation.sensitiveHits),
    ...note(zh ? '套话' : 'Stock phrases', evaluation.templateClicheHits),
  ];
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function buildFinalHtml(
  skill: SkillScenario,
  finalBody: string,
  locale: Locale,
): string {
  const brand = locale === 'zh' ? '澄观数科 · 雇主品牌' : 'Clearview Tech · Employer Brand';
  const headline = escapeHtml(skill.headline[locale]);
  const tag = escapeHtml(skill.fixedAsset.tag[locale]);
  const caption = escapeHtml(skill.fixedAsset.caption[locale]);
  const body = escapeHtml(finalBody.trim());
  const assetId = escapeHtml(skill.fixedAsset.id);

  return [
    `<article class="brand-release" data-skill="${skill.id}-${skill.version}">`,
    `  <figure class="brand-hero" data-fixed-asset="${assetId}">`,
    `    <img src="https://gabrielchen.me/assets/brand/${assetId}.webp" alt="${caption}" />`,
    `    <figcaption>${tag} · ${caption}</figcaption>`,
    `  </figure>`,
    `  <header>`,
    `    <p class="eyebrow">${brand}</p>`,
    `    <h1>${headline}</h1>`,
    `  </header>`,
    `  <p>${body}</p>`,
    `</article>`,
  ].join('\n');
}
