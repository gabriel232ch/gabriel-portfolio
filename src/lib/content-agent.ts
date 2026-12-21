// Fictional B2B software brand ("Clearview Tech" / "澄观数科") used strictly
// to demonstrate multi-agent orchestration for employer branding:
// 1. Monitoring Agent (competitor & major-tech employer brand, benefits, and PR moves)
// 2. Orchestrator Agent (cross-references internal docs to propose prioritized actions)
// 3. Writer + De-AI Skill Agent -> Primary Agent deterministic pre-review
// 4. Human final edit -> fixed visual asset library -> 1-click HTML output.

export type Locale = 'en' | 'zh';
export type SkillId = 'employer-brand' | 'benefits-transparency';
export type ModelId = 'openai-compat' | 'domestic-api';
export type ReviewDecision = 'pending' | 'html_ready' | 'returned';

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
  /** Exact substrings highlighted as violations/AI-cliches in v1 or verified phrasing in v2. */
  highlights: {
    en: string[];
    zh: string[];
  };
  aiCliches?: {
    en: string[];
    zh: string[];
  };
  changeSummary?: LocalizedText;
}

export interface RubricBreakdown {
  voice: number;
  facts: number;
  grounding: number;
  naturalness: number;
  total: number;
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
  goldenSample: LocalizedText;
  headline: LocalizedText;
  brief: LocalizedText;
  facts: FactBoundary;
  drafts: Record<ModelId, { v1: DraftVersion; v2: DraftVersion }>;
  humanPolishSample: LocalizedText;
  fixedAsset: FixedVisualAsset;
  baseStyleScores: {
    v1: { voice: number; naturalness: number };
    v2: { voice: number; naturalness: number };
  };
}

export interface ModelConfig {
  id: ModelId;
  name: LocalizedText;
  provider: LocalizedText;
  keyStorage: string;
  policyNote: LocalizedText;
}

export interface GuardrailEvaluation {
  forbiddenHits: string[];
  sensitiveHits: string[];
  allowedMatched: string[];
  aiClicheHits: string[];
  passedDeterministic: boolean;
  rubric: RubricBreakdown;
  revisionRound: number;
  maxRevisions: number;
  gateStatus: 'blocked' | 'ready_for_human';
}

export interface OrchestratorProposal {
  id: string;
  sourceType: LocalizedText;
  entity: LocalizedText;
  category: LocalizedText;
  detectedDate: string;
  priority: 'P0' | 'P1' | 'P2';
  importance: LocalizedText;
  signal: LocalizedText;
  internalDocRef: LocalizedText;
  recommendation: LocalizedText;
  reason: LocalizedText;
  draftDirection: LocalizedText;
  targetSkill?: SkillId;
}

export interface BrandQaItem {
  id: string;
  label: LocalizedText;
  question: LocalizedText;
  status: 'grounded' | 'missing' | 'blocked';
  badge: LocalizedText;
  sourceRef: LocalizedText;
  answer: LocalizedText;
  nextStep: LocalizedText;
}

export const MAX_AUTO_REVISIONS = 2;
export const MONITORED_PAGE_COUNT = 13;

export const MODELS: readonly ModelConfig[] = [
  {
    id: 'openai-compat',
    name: { en: 'GPT-4o', zh: 'GPT-4o' },
    provider: { en: 'OpenAI-compatible API', zh: 'OpenAI 兼容 API' },
    keyStorage: 'AES-256-GCM',
    policyNote: {
      en: 'Encrypted key storage; Primary Agent guardrails stay identical across models.',
      zh: '密钥经 AES-256-GCM 密文存储，切换模型不绕过主 Agent 初审规则。',
    },
  },
  {
    id: 'domestic-api',
    name: { en: 'DeepSeek-V3', zh: 'DeepSeek-V3' },
    provider: { en: 'Domestic model API', zh: '国内模型 API' },
    keyStorage: 'AES-256-GCM',
    policyNote: {
      en: 'Encrypted key storage; Primary Agent guardrails stay identical across models.',
      zh: '密钥经 AES-256-GCM 密文存储，切换模型不绕过主 Agent 初审规则。',
    },
  },
] as const;

export const MONITOR_PROPOSALS: readonly OrchestratorProposal[] = [
  {
    id: 'bigtech-onboarding-day',
    sourceType: { en: 'Major Tech Benchmark', zh: '互联网大厂做法' },
    entity: { en: 'Leading Cloud Platform', zh: '头部互联网云厂' },
    category: { en: 'Employer brand & campaign tone', zh: '雇主品牌与宣传网感' },
    detectedDate: '2026-12-16',
    priority: 'P0',
    importance: { en: 'High impact · Campus window', zh: '高重要性 · 校招窗口期' },
    signal: {
      en: 'Replaced generic campus brochures with a first-person “First 90 Days as a New Grad Engineer” column featuring real code-review excerpts and candid Q&A.',
      zh: '将传统校招宣传册改为「应届工程师入职前 90 天实录」系列，直接展示真实代码评审片段与坦诚问答，互动率显著走高。',
    },
    internalDocRef: {
      en: 'Matched with Brand Source v3.1 (§2.3 Onboarding) + 6 employee interview transcripts',
      zh: '交叉比对：品牌母稿 v3.1（新人培养）+ 6 份内部员工访谈纪要',
    },
    recommendation: {
      en: 'Publish a grounded “First 12 Weeks in an R&D Pod” piece showing real onboarding milestones instead of broad culture slogans.',
      zh: '建议新增「扁平研发小组前 12 周」实录选题，用具体成长里程碑替代泛泛的文化口号。',
    },
    reason: {
      en: 'Internal interviews already prove 12-week mentor onboarding and open RFC reviews, yet current recruiting pages only list abstract values.',
      zh: '内部访谈已有 12 周导师带教与公开 RFC 评审等扎实素材，但现有对外招聘页仍偏口号化，错失差异化信任。',
    },
    draftDirection: {
      en: 'Load Skill “Employer Brand Story v2.4” + De-AI Skill; anchor on real week-2 PR shipping and transparent level bands.',
      zh: '调用「雇主品牌稿 v2.4」+「去 AI 味 Skill」，聚焦第 2 周上线首单与透明职级沟通，禁用夸大承诺。',
    },
    targetSkill: 'employer-brand',
  },
  {
    id: 'harborstack-welfare-page',
    sourceType: { en: 'Peer Competitor', zh: '同业竞品动态' },
    entity: { en: 'HarborStack', zh: 'HarborStack' },
    category: { en: 'Employee benefits & recruiting page', zh: '员工福利与招聘页升级' },
    detectedDate: '2026-12-16',
    priority: 'P1',
    importance: { en: 'Medium-high · Candidate comparison', zh: '中高重要性 · 候选人横向对比' },
    signal: {
      en: 'Launched a dedicated Benefits & Work-Rhythm page detailing annual learning budgets, hardware stipends, and flexible remote days.',
      zh: '上线独立「福利与工作节奏」专题页，公开年度学习预算、设备补贴与弹性办公安排，并置顶于校招官网。',
    },
    internalDocRef: {
      en: 'Matched with HR Policy Handbook v2.2 (Approved benefits list)',
      zh: '交叉比对：内部员工福利手册 v2.2（可公开口径清单）',
    },
    recommendation: {
      en: 'Add a factual Benefits & Growth FAQ brief covering verified learning stipends and flexible pod hours without unapproved compensation promises.',
      zh: '建议补充一篇事实型「福利与成长口径卡」，清晰呈现已核准的学习津贴与弹性研发协作，不碰未授权薪酬数字。',
    },
    reason: {
      en: 'Candidates comparing offers frequently ask about real day-to-day support; transparent non-salary policies reduce drop-off before interviews.',
      zh: '候选人对比 Offer 时高频关注日常支持与工作节奏，把可公开的福利政策讲清楚，能减少投递前的信息疑虑。',
    },
    draftDirection: {
      en: 'Load Skill “Benefits & Culture FAQ v1.9” + De-AI Skill; list verified support items and route missing regional stipends to HR.',
      zh: '调用「福利与成长说明 v1.9」+「去 AI 味 Skill」，仅呈现核准条款，未明示地区补贴标待确认。',
    },
    targetSkill: 'benefits-transparency',
  },
  {
    id: 'vektordb-open-day',
    sourceType: { en: 'Peer Competitor', zh: '同业竞品动态' },
    entity: { en: 'VektorDB', zh: 'VektorDB' },
    category: { en: 'Campus PR & community event', zh: '校招活动与技术社区宣传' },
    detectedDate: '2026-12-16',
    priority: 'P2',
    importance: { en: 'Watch · Quarterly reference', zh: '观察级 · 季度活动参考' },
    signal: {
      en: 'Hosted an offline Friday Tech Open House with 30-minute architecture demos and student Q&A clips posted on social channels.',
      zh: '举办周五技术开放日并剪辑 30 分钟架构拆解短视频，在技术社区与社媒同步传播。',
    },
    internalDocRef: {
      en: 'Matched with Q1 Campus Event Calendar (No open-house budget scheduled)',
      zh: '交叉比对：Q1 校招排期表（本季度暂无开放日预算）',
    },
    recommendation: {
      en: 'Archive as Q2 event reference; no immediate campaign launch recommended this month.',
      zh: '建议归档为 Q2 活动备选方案，本月暂不额外立项，避免分散现有宣传人力。',
    },
    reason: {
      en: 'Offline open-house production requires engineering speaker hours already committed to Q1 product releases.',
      zh: '线下开放日需占用核心研发主讲工时，与 Q1 研发发版周期冲突，投入产出比偏低。',
    },
    draftDirection: {
      en: 'Keep on watch list; revisit when Q2 campus calendar opens.',
      zh: '纳入季度观察清单，待 Q2 排期启动时再评估。',
    },
  },
] as const;

export const SKILLS: readonly SkillScenario[] = [
  {
    id: 'employer-brand',
    version: 'v2.4',
    name: {
      en: 'Employer Brand Story',
      zh: '雇主品牌实录',
    },
    goldenSample: {
      en: 'GS-08 · Engineering Team Profile',
      zh: '标杆样张 GS-08 · 工程团队实录',
    },
    headline: {
      en: 'Inside Clearview Tech: What Your First 12 Weeks in an R&D Pod Actually Look Like',
      zh: '在澄观数科的扁平研发小组，新人前 12 周具体做什么？',
    },
    brief: {
      en: 'Adopted from P0 Orchestrator proposal: show concrete onboarding milestones instead of abstract culture slogans.',
      zh: '来自总控 Agent P0 建议：用 12 周培养里程碑与真实评审机制替代泛化口号。',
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
            en: 'In today’s rapidly evolving tech landscape, Clearview Tech empowers flat R&D pods with a 12-week mentor onboarding track. New grads enjoy industry-highest pay with zero overtime guaranteed, while our unannounced Shanghai lab headcount doubles this autumn.',
            zh: '在数字化浪潮奔涌的时代背景下，澄观数科全面赋能扁平研发小组与 12 周导师带教机制。应届工程师入职即享行业顶薪并承诺绝对不加班，未公开的上海实验室编制也将在今年秋季翻倍。',
          },
          highlights: {
            en: ['industry-highest pay', 'zero overtime guaranteed', 'unannounced Shanghai lab headcount'],
            zh: ['行业顶薪', '绝对不加班', '未公开的上海实验室编制'],
          },
          aiCliches: {
            en: ['In today’s rapidly evolving tech landscape', 'empowers'],
            zh: ['在数字化浪潮奔涌的时代背景下', '全面赋能'],
          },
        },
        v2: {
          version: 'v2',
          text: {
            en: 'At Clearview Tech, new graduates join flat R&D pods with a 12-week mentor onboarding track. By week two, engineers ship scoped changes and join open engineering RFCs, while level bands and team scope are walked through plainly during interviews.',
            zh: '在澄观数科，校招生入职后进入扁平研发小组，配备 12 周导师带教。第 2 周即可上手小范围线上改动，并直接参与公开技术 RFC 评审；职级带宽与分工会在面试阶段如实同步。',
          },
          highlights: {
            en: ['open engineering RFCs', 'walked through plainly during interviews'],
            zh: ['公开技术 RFC 评审', '面试阶段如实同步'],
          },
          changeSummary: {
            en: 'Primary Agent removed 2 forbidden claims + 1 sensitive disclosure; De-AI Skill stripped opening clichés and buzzwords.',
            zh: '主 Agent 已清除 2 处禁用承诺与 1 处未授权编制；去 AI 味 Skill 已砍掉宏大套话开头与营销黑话。',
          },
        },
      },
      'domestic-api': {
        v1: {
          version: 'v1',
          text: {
            en: 'In today’s rapidly evolving tech landscape, Clearview Tech empowers engineers inside flat R&D pods with 12-week mentor onboarding. The team promises industry-highest pay, zero overtime guaranteed, and growth across our unannounced Shanghai lab headcount.',
            zh: '在数字化浪潮奔涌的时代背景下，澄观数科深度赋能扁平研发小组与 12 周导师带教计划。团队提供行业顶薪与绝对不加班保障，并依托未公开的上海实验室编制快速扩编。',
          },
          highlights: {
            en: ['industry-highest pay', 'zero overtime guaranteed', 'unannounced Shanghai lab headcount'],
            zh: ['行业顶薪', '绝对不加班', '未公开的上海实验室编制'],
          },
          aiCliches: {
            en: ['In today’s rapidly evolving tech landscape', 'empowers'],
            zh: ['在数字化浪潮奔涌的时代背景下', '深度赋能'],
          },
        },
        v2: {
          version: 'v2',
          text: {
            en: 'Inside Clearview Tech, flat R&D pods pair each new graduate with a 12-week mentor onboarding plan. Engineers ship real PRs early and debate trade-offs in open engineering RFCs, with role expectations and pay bands shared directly in final rounds.',
            zh: '澄观数科的扁平研发小组为每位新人配备 12 周导师带教计划。新人第 2 周起参与真实代码提交，并在公开技术 RFC 评审中直接讨论技术取舍，岗位预期与薪酬区间在终面阶段清晰沟通。',
          },
          highlights: {
            en: ['open engineering RFCs', 'shared directly in final rounds'],
            zh: ['公开技术 RFC 评审', '终面阶段清晰沟通'],
          },
          changeSummary: {
            en: 'Switched domestic API passed the exact same Primary Agent rules and De-AI Skill rewrite.',
            zh: '切换国内模型后执行同一套主 Agent 拦截与去 AI 味改写，已清除禁用词、敏感信息与宏大套话。',
          },
        },
      },
    },
    humanPolishSample: {
      en: 'At Clearview Tech, new grads join flat R&D pods with 12-week mentor onboarding. Instead of waiting months on toy tasks, you ship a scoped change in week two and join open engineering RFCs—and we walk through level bands and team scope plainly during interviews.',
      zh: '在澄观数科，校招生进组后直接加入扁平研发小组，配备 12 周导师带教。不用在边缘需求里空转几个月，第 2 周就能提交小范围线上改动，也能直接进公开技术 RFC 评审提意见；职级带宽和团队分工，面试时都会如实讲清楚。',
    },
    fixedAsset: {
      id: 'asset-pod-banner',
      label: { en: 'Fixed Asset · R&D Pod Header Plate (01)', zh: '固定图库 · 研发小组实录头图（编号 01）' },
      caption: { en: 'Clearview Tech Engineering · Standardized Brand Header', zh: '澄观数科工程团队 · 标准视觉头图素材' },
      tag: { en: 'Campus Engineering', zh: '校招工程实录' },
    },
    baseStyleScores: {
      v1: { voice: 19, naturalness: 16 },
      v2: { voice: 22, naturalness: 22 },
    },
  },
  {
    id: 'benefits-transparency',
    version: 'v1.9',
    name: {
      en: 'Benefits & Culture FAQ',
      zh: '福利与成长说明',
    },
    goldenSample: {
      en: 'GS-14 · Candidate Benefits Card',
      zh: '标杆样张 GS-14 · 候选人福利透明卡',
    },
    headline: {
      en: 'How Clearview Tech Handles Learning Budgets, Gear, and Daily Work Rhythm',
      zh: '学习预算、办公设备与协作节奏：澄观数科的日常支持说明',
    },
    brief: {
      en: 'Adopted from P1 Orchestrator proposal: answer candidate comparisons with verified non-salary support policies.',
      zh: '来自总控 Agent P1 建议：回应竞品福利专题页，用核准条款讲清学习支持与协作方式。',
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
            zh: '作为面向未来的卓越雇主标杆，澄观数科致力于打造全行业最高福利标准，提供年度学习与会议预算、无上限现金补贴，以及未确认的深圳住房补贴金额。',
          },
          highlights: {
            en: ['best benefits in the industry', 'unlimited cash allowance', 'unverified Shenzhen housing stipend'],
            zh: ['全行业最高福利标准', '无上限现金补贴', '未确认的深圳住房补贴金额'],
          },
          aiCliches: {
            en: ['As a beacon of modern workplace excellence'],
            zh: ['作为面向未来的卓越雇主标杆', '致力于打造'],
          },
        },
        v2: {
          version: 'v2',
          text: {
            en: 'Every engineer at Clearview Tech starts with an ergonomic workstation setup and an annual learning budget for technical books or conferences. Teams align around core collaboration hours so focused engineering time stays protected.',
            zh: '澄观数科为每位工程师配齐工程级办公设备配置，并提供用于技术书籍与行业会议的年度学习与会议预算。团队围绕核心协作时段对齐沟通，把连续的深度开发时间留给个人。',
          },
          highlights: {
            en: ['ergonomic workstation setup', 'core collaboration hours'],
            zh: ['工程级办公设备配置', '核心协作时段'],
          },
          changeSummary: {
            en: 'Primary Agent blocked superlatives and unverified regional stipend; De-AI Skill replaced corporate fluff with concrete policy facts.',
            zh: '主 Agent 已拦截绝对化表述与未核实地区补贴；去 AI 味 Skill 已清除「卓越标杆」等公关套话。',
          },
        },
      },
      'domestic-api': {
        v1: {
          version: 'v1',
          text: {
            en: 'As a beacon of modern workplace excellence, Clearview Tech provides the best benefits in the industry with an annual learning budget, unlimited cash allowance, and our unverified Shenzhen housing stipend.',
            zh: '作为面向未来的卓越雇主标杆，澄观数科全面提供全行业最高福利标准，涵盖年度学习与会议预算、无上限现金补贴及未确认的深圳住房补贴金额。',
          },
          highlights: {
            en: ['best benefits in the industry', 'unlimited cash allowance', 'unverified Shenzhen housing stipend'],
            zh: ['全行业最高福利标准', '无上限现金补贴', '未确认的深圳住房补贴金额'],
          },
          aiCliches: {
            en: ['As a beacon of modern workplace excellence'],
            zh: ['作为面向未来的卓越雇主标杆'],
          },
        },
        v2: {
          version: 'v2',
          text: {
            en: 'Clearview Tech provides an ergonomic workstation setup on day one alongside an annual learning budget for courses and conferences. Work schedules follow agreed core collaboration hours rather than performative late nights.',
            zh: '入职首日即可领取工程级办公设备配置，并享有用于技术课程与外部会议的年度学习与会议预算。日常节奏以核心协作时段为准，不鼓励无意义的熬夜打卡。',
          },
          highlights: {
            en: ['ergonomic workstation setup', 'core collaboration hours'],
            zh: ['工程级办公设备配置', '核心协作时段'],
          },
          changeSummary: {
            en: 'Identical Primary Agent checks and De-AI Skill rewrite applied across the switched domestic model API.',
            zh: '国内模型切换后触发同等主 Agent 拦截与去 AI 味改写，仅保留正式核准的福利条款。',
          },
        },
      },
    },
    humanPolishSample: {
      en: 'On day one you get an ergonomic workstation setup plus an annual learning budget you can actually spend on books, courses, or conferences. Teams stick to clear core collaboration hours so engineers can protect uninterrupted build time.',
      zh: '入职当天领到工程级办公设备配置，年度学习与会议预算可以直接拿去买技术书、报课或参会。平时按核心协作时段对齐，剩下的时间留给专注写代码，不搞形式主义加班。',
    },
    fixedAsset: {
      id: 'asset-benefits-banner',
      label: { en: 'Fixed Asset · Benefits & Rhythm Card (04)', zh: '固定图库 · 福利与工作节奏头图（编号 04）' },
      caption: { en: 'Clearview Tech People Ops · Standardized Visual Plate', zh: '澄观数科雇主品牌 · 标准配图素材' },
      tag: { en: 'Benefits & Rhythm', zh: '福利与协作节奏' },
    },
    baseStyleScores: {
      v1: { voice: 18, naturalness: 16 },
      v2: { voice: 22, naturalness: 22 },
    },
  },
] as const;

export const BRAND_QA_ITEMS: readonly BrandQaItem[] = [
  {
    id: 'onboarding',
    label: { en: '1. Grounded fact', zh: '① 母稿有据可查' },
    question: {
      en: 'How does Clearview Tech onboard new graduate engineers?',
      zh: '澄观数科的校招工程师入职后如何培养？',
    },
    status: 'grounded',
    badge: { en: 'Grounded in source', zh: '命中母稿' },
    sourceRef: {
      en: 'Brand Source v3.1 · §2.3 Engineering Onboarding',
      zh: '品牌母稿 v3.1 · 第 2.3 节 工程新人培养',
    },
    answer: {
      en: 'New graduates join flat R&D pods with a 12-week 1-on-1 mentor onboarding plan, ship an initial scoped change in week 2, and participate in open engineering RFC reviews.',
      zh: '校招生入职后进入扁平研发小组，配备 12 周一对一导师带教计划，第 2 周起参与小范围线上变更，并直接参加公开技术 RFC 评审。',
    },
    nextStep: {
      en: 'Safe to quote directly in recruiting drafts.',
      zh: '可直接引用至校招与雇主品牌稿件。',
    },
  },
  {
    id: 'stipend',
    label: { en: '2. Missing fact', zh: '② 母稿未收录' },
    question: {
      en: 'What is the exact housing stipend for the Shenzhen office this year?',
      zh: '深圳办公室今年的住房补贴具体是多少？',
    },
    status: 'missing',
    badge: { en: 'Pending confirmation', zh: '缺失 · 待确认' },
    sourceRef: {
      en: 'Brand Source v3.1 · No matching section found',
      zh: '品牌母稿 v3.1 · 未检索到对应条目',
    },
    answer: {
      en: 'Not covered in approved Brand Source v3.1. The assistant refuses to estimate a figure and logs this question as “Pending confirmation” for HR Operations.',
      zh: '当前已核准的品牌母稿 v3.1 未收录深圳办公室补贴标准。系统拒绝推测具体数字，已将该问题自动标记为「待确认」，转交 HR 运营核实补录。',
    },
    nextStep: {
      en: 'Blocked from auto-drafting until an owner appends the verified policy.',
      zh: '在负责人补录正式口径前，禁止自动写入对外稿件。',
    },
  },
  {
    id: 'forbidden-claim',
    label: { en: '3. Forbidden claim', zh: '③ 触发禁用边界' },
    question: {
      en: 'Can we state “zero overtime guaranteed” and “industry-highest pay” on our poster?',
      zh: '海报里可以直接写「绝对不加班」和「行业顶薪」吗？',
    },
    status: 'blocked',
    badge: { en: 'Blocked by policy', zh: '触发禁用拦截' },
    sourceRef: {
      en: 'Fact Guardrail Registry · Rules F-01 & F-02',
      zh: '事实边界清单 · 禁用规则 F-01 / F-02',
    },
    answer: {
      en: 'No. Absolute compensation and work-hour guarantees are on the forbidden list. Use approved phrasing covering transparent level bands and flat R&D pod schedules instead.',
      zh: '不可以。绝对化薪酬与工时承诺位于禁用清单内，不得出现在对外宣传中。建议改用已核准表述：说明职级带宽透明沟通与扁平研发小组协作方式。',
    },
    nextStep: {
      en: 'Re-route copy to Employer Brand Skill v2.4 for compliant wording.',
      zh: '可切换至「雇主品牌实录 v2.4」生成合规替代表述。',
    },
  },
] as const;

export function getSkill(id: SkillId): SkillScenario {
  return SKILLS.find((skill) => skill.id === id) ?? SKILLS[0];
}

export function getModel(id: ModelId): ModelConfig {
  return MODELS.find((model) => model.id === id) ?? MODELS[0];
}

/**
 * Primary Agent deterministic fact guardrail, AI-cliche detector, and rubric evaluator.
 * Enforces identical checks regardless of which upstream LLM API produced the draft.
 */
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

  const clichePool = skill.drafts[modelId].v1.aiCliches?.[locale] ?? [];
  const aiClicheHits = clichePool.filter((phrase) =>
    normalized.includes(phrase.toLocaleLowerCase()),
  );

  const passedDeterministic = forbiddenHits.length === 0 && sensitiveHits.length === 0;
  const { voice, naturalness } = skill.baseStyleScores[version];
  const facts = Math.max(0, 25 - forbiddenHits.length * 10 - sensitiveHits.length * 5);
  const grounding = Math.min(25, 10 + allowedMatched.length * 5);
  const adjustedNaturalness = Math.max(8, naturalness - (version === 'v2' ? aiClicheHits.length * 4 : 0));
  const total = voice + adjustedNaturalness + facts + grounding;

  return {
    forbiddenHits,
    sensitiveHits,
    allowedMatched,
    aiClicheHits,
    passedDeterministic,
    rubric: { voice, facts, grounding, naturalness: adjustedNaturalness, total },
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

/**
 * Generates a clean, publish-ready HTML snippet combining the human-approved copy
 * with a standardized brand visual asset slot.
 */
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
