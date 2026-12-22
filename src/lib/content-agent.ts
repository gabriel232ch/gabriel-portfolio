// Fictional B2B software brand ("Clearview Tech" / "澄观数科") used strictly
// to demonstrate a focused 3-step multi-agent workflow:
// 1. Monitoring Agent + Orchestrator Agent (peer/major-tech signals -> prioritized proposal -> human adoption)
// 2. Writer Agent + Versioned Skill + Phrasing-Polish Skill -> Primary Agent deterministic pre-review
// 3. Human final edit -> fixed brand visual -> live preview & 1-click HTML export.

export type Locale = 'en' | 'zh';
export type SkillId = 'employer-brand' | 'benefits-transparency';
export type ModelId = 'openai-compat' | 'domestic-api';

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
  provider: LocalizedText;
  keyStorage: string;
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
    id: 'openai-compat',
    name: { en: 'GPT-4o', zh: 'GPT-4o' },
    provider: { en: 'OpenAI-compatible', zh: 'OpenAI 兼容' },
    keyStorage: 'AES-256-GCM',
  },
  {
    id: 'domestic-api',
    name: { en: 'DeepSeek-V3', zh: 'DeepSeek-V3' },
    provider: { en: 'Domestic API', zh: '国内模型 API' },
    keyStorage: 'AES-256-GCM',
  },
] as const;

export const MONITOR_PROPOSALS: readonly OrchestratorProposal[] = [
  {
    id: 'bigtech-onboarding-day',
    sourceType: { en: 'Major Tech', zh: '互联网大厂' },
    entity: { en: 'Leading Cloud Platform', zh: '头部互联网云厂' },
    category: { en: 'Employer branding & trending format', zh: '雇主品牌 · 热点形式' },
    priority: 'P0',
    importance: { en: 'High priority', zh: '高优先级' },
    signal: {
      en: 'Replaced campus brochures with a “First 90 Days as a New Grad Engineer” column showing real code reviews.',
      zh: '用「应届生入职前 90 天实录」专栏替代传统宣传册，直接展示真实代码评审。',
    },
    internalDocRef: {
      en: 'Official Fact Base v3.1 + 6 employee interviews',
      zh: '对照：官方资料库 v3.1 + 6 份员工访谈',
    },
    recommendation: {
      en: 'Publish a grounded “First 12 Weeks in an R&D Pod” piece using concrete onboarding milestones.',
      zh: '建议新增「扁平研发小组前 12 周」实录选题，用真实培养节点替代空泛口号。',
    },
    reason: {
      en: 'Internal interviews already verify 12-week mentor onboarding and open RFC reviews, yet current career pages still read like slogans.',
      zh: '员工访谈已有 12 周导师带教与公开 RFC 评审等扎实素材，但现有招聘页仍偏口号化。',
    },
    targetSkill: 'employer-brand',
  },
  {
    id: 'harborstack-welfare-page',
    sourceType: { en: 'Peer Move', zh: '同行动态' },
    entity: { en: 'HarborStack', zh: 'HarborStack' },
    category: { en: 'Employee benefits page', zh: '员工福利 · 招聘页升级' },
    priority: 'P1',
    importance: { en: 'Medium-high', zh: '中高优先级' },
    signal: {
      en: 'Launched a public Benefits & Work-Rhythm page covering learning budgets, gear, and flexible hours.',
      zh: '上线独立「福利与工作节奏」专题页，公开学习预算、办公设备与弹性办公政策。',
    },
    internalDocRef: {
      en: 'Employee Benefits Handbook v2.2',
      zh: '对照：员工福利手册 v2.2',
    },
    recommendation: {
      en: 'Add a factual Benefits & Growth FAQ brief quoting only verified non-salary support terms.',
      zh: '建议补充事实型「福利与成长说明」，清晰呈现已核准的学习预算与协作节奏。',
    },
    reason: {
      en: 'Offer-stage candidates ask directly about daily support; transparent non-salary policies reduce pre-interview hesitation.',
      zh: '候选人对比 Offer 时高频关注日常支持与工作节奏，提前透明呈现可降低投递顾虑。',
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
      'openai-compat': {
        v1: {
          version: 'v1',
          text: {
            en: 'In today’s rapidly evolving tech landscape, Clearview Tech empowers flat R&D pods with 12-week mentor onboarding. New grads get industry-highest pay, zero overtime guaranteed, and growth in our unannounced Shanghai lab headcount.',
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
            en: 'New grads at Clearview Tech join flat R&D pods with 12-week mentor onboarding. By week two, engineers ship scoped changes and join open engineering RFCs, with level bands discussed plainly during interviews.',
            zh: '校招生入职澄观数科后加入扁平研发小组，配备 12 周导师带教。第 2 周起参与小范围线上改动并进入公开技术 RFC 评审，职级带宽与分工在面试阶段如实同步。',
          },
          highlights: {
            en: ['flat R&D pods', '12-week mentor onboarding', 'open engineering RFCs'],
            zh: ['扁平研发小组', '12 周导师带教', '公开技术 RFC 评审'],
          },
        },
      },
      'domestic-api': {
        v1: {
          version: 'v1',
          text: {
            en: 'In today’s rapidly evolving tech landscape, Clearview Tech empowers flat R&D pods with 12-week mentor onboarding, offering industry-highest pay, zero overtime guaranteed, and an unannounced Shanghai lab headcount.',
            zh: '在数字化浪潮奔涌的时代背景下，澄观数科深度赋能扁平研发小组与 12 周导师带教，提供行业顶薪与绝对不加班保障，并依托未公开的上海实验室编制扩编。',
          },
          highlights: {
            en: ['industry-highest pay', 'zero overtime guaranteed', 'unannounced Shanghai lab headcount'],
            zh: ['行业顶薪', '绝对不加班', '未公开的上海实验室编制'],
          },
          templateCliches: {
            en: ['In today’s rapidly evolving tech landscape', 'empowers'],
            zh: ['在数字化浪潮奔涌的时代背景下', '深度赋能'],
          },
        },
        v2: {
          version: 'v2',
          text: {
            en: 'Inside Clearview Tech, flat R&D pods pair each new graduate with 12-week mentor onboarding. Engineers ship real PRs early and debate trade-offs in open engineering RFCs, with pay bands shared clearly in final rounds.',
            zh: '澄观数科的扁平研发小组为新人配备 12 周导师带教。第 2 周起参与真实代码提交，并在公开技术 RFC 评审中讨论方案取舍，薪酬区间在终面清晰沟通。',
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
      zh: '校招生进组后直接加入扁平研发小组，配备 12 周导师带教。不用在边缘需求里空转，第 2 周就能提小范围线上改动并参与公开技术 RFC 评审；职级和分工，面试时都会如实讲清楚。',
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
      'openai-compat': {
        v1: {
          version: 'v1',
          text: {
            en: 'As a beacon of modern workplace excellence, Clearview Tech offers the best benefits in the industry, including an annual learning budget, unlimited cash allowance, and an unverified Shenzhen housing stipend.',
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
            en: 'Every engineer starts with an ergonomic workstation setup and an annual learning budget for books or conferences. Teams align around core collaboration hours so focused build time stays protected.',
            zh: '每位工程师配齐工程级办公设备配置，并享有用于技术书籍与会议的年度学习与会议预算。团队按核心协作时段对齐沟通，保留连续开发时间。',
          },
          highlights: {
            en: ['ergonomic workstation setup', 'annual learning budget', 'core collaboration hours'],
            zh: ['工程级办公设备配置', '年度学习与会议预算', '核心协作时段'],
          },
        },
      },
      'domestic-api': {
        v1: {
          version: 'v1',
          text: {
            en: 'As a beacon of modern workplace excellence, Clearview Tech provides the best benefits in the industry with an annual learning budget, unlimited cash allowance, and our unverified Shenzhen housing stipend.',
            zh: '作为面向未来的卓越雇主标杆，澄观数科提供全行业最高福利标准，含年度学习与会议预算、无上限现金补贴和未确认的深圳住房补贴金额。',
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
    label: { en: '1. Verified in fact base', zh: '① 资料库有据可查' },
    question: {
      en: 'How does Clearview Tech onboard new graduate engineers?',
      zh: '校招工程师入职后如何培养？',
    },
    status: 'grounded',
    badge: { en: 'Verified in fact base', zh: '命中官方资料库' },
    sourceRef: {
      en: 'Official Fact Base v3.1 · §2.3 Onboarding',
      zh: '官方资料库 v3.1 · 第 2.3 节',
    },
    answer: {
      en: 'New graduates join flat R&D pods with 12-week mentor onboarding, ship a scoped change in week 2, and join open engineering RFC reviews.',
      zh: '校招生加入扁平研发小组，配备 12 周导师带教，第 2 周起参与小范围线上改动并参加公开技术 RFC 评审。',
    },
  },
  {
    id: 'stipend',
    label: { en: '2. Missing in fact base', zh: '② 资料库未收录' },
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
      zh: '官方资料库 v3.1 未收录深圳办公室补贴标准。Agent 不作推测，已标记「待确认」转交 HR 核实补录。',
    },
  },
  {
    id: 'forbidden-claim',
    label: { en: '3. Off-limits claim', zh: '③ 触发禁用规则' },
    question: {
      en: 'Can we write “zero overtime guaranteed” and “industry-highest pay”?',
      zh: '宣传页可以直接写「绝对不加班」「行业顶薪」吗？',
    },
    status: 'blocked',
    badge: { en: 'Blocked by rule', zh: '触发禁用拦截' },
    sourceRef: {
      en: 'Fact Rules · Off-limits F-01 / F-02',
      zh: '事实规则清单 · 禁用项 F-01 / F-02',
    },
    answer: {
      en: 'No. Absolute compensation and work-hour guarantees are off-limits; use verified wording covering transparent level bands and flat R&D pods.',
      zh: '不可以。绝对化薪酬与工时承诺属于禁用项，请改用核准表述说明透明职级带宽与扁平研发小组协作方式。',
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
  const draft = skill.drafts[modelId][version];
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

  const clichePool = skill.drafts[modelId].v1.templateCliches?.[locale] ?? [];
  const templateClicheHits = clichePool.filter((phrase) =>
    normalized.includes(phrase.toLocaleLowerCase()),
  );

  const passedDeterministic = forbiddenHits.length === 0 && sensitiveHits.length === 0;
  const { tone, clarity } = skill.baseStyleScores[version];
  const facts = Math.max(0, 25 - forbiddenHits.length * 10 - sensitiveHits.length * 5);
  const grounding = Math.min(25, 10 + allowedMatched.length * 5);
  const adjustedClarity = Math.max(8, clarity - (version === 'v2' ? templateClicheHits.length * 4 : 0));
  const totalScore = tone + adjustedClarity + facts + grounding;

  return {
    forbiddenHits,
    sensitiveHits,
    allowedMatched,
    templateClicheHits,
    passedDeterministic,
    totalScore,
    revisionRound: version === 'v1' ? 0 : 1,
    maxRevisions: MAX_AUTO_REVISIONS,
    gateStatus: passedDeterministic ? 'ready_for_human' : 'blocked',
  };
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
    `    <img src="/assets/brand/${assetId}.webp" alt="${caption}" />`,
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
