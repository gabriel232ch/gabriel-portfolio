// Fictional B2B software brand ("Clearview Tech" / "澄观数科") used strictly
// to demonstrate deterministic fact guardrails, rubric-guided auto-revision,
// grounded brand Q&A, and weekly competitor diffing in the browser.

export type Locale = 'en' | 'zh';
export type SkillId = 'employer-brand' | 'competitor-brief';
export type ModelId = 'openai-compat' | 'domestic-api';
export type ReviewDecision = 'pending' | 'approved' | 'returned';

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
  /** Exact substrings highlighted as removed/flagged in v1 or verified in v2. */
  highlights: {
    en: string[];
    zh: string[];
  };
  changeSummary?: LocalizedText;
}

export interface RubricBreakdown {
  voice: number;
  facts: number;
  grounding: number;
  conciseness: number;
  total: number;
}

export interface SkillScenario {
  id: SkillId;
  version: string;
  name: LocalizedText;
  goldenSample: LocalizedText;
  brief: LocalizedText;
  facts: FactBoundary;
  drafts: Record<ModelId, { v1: DraftVersion; v2: DraftVersion }>;
  /** Base stylistic scores (voice + conciseness) before deterministic fact deductions. */
  baseStyleScores: {
    v1: { voice: number; conciseness: number };
    v2: { voice: number; conciseness: number };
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
  passedDeterministic: boolean;
  rubric: RubricBreakdown;
  revisionRound: number;
  maxRevisions: number;
  gateStatus: 'blocked' | 'ready_for_human';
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

export interface CompetitorDiffItem {
  id: string;
  company: string;
  surface: LocalizedText;
  detectedDate: string;
  deltaBadge: LocalizedText;
  relevance: 'high' | 'medium' | 'watch';
  summary: LocalizedText;
  actionNote: LocalizedText;
  /** Optional Skill to pre-load when converting this diff into a drafting brief. */
  targetSkill?: SkillId;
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
      en: 'Key stored encrypted; identical deterministic guardrails enforced.',
      zh: '密钥经 AES-256-GCM 密文存储，切换模型不绕过审校规则。',
    },
  },
  {
    id: 'domestic-api',
    name: { en: 'DeepSeek-V3', zh: 'DeepSeek-V3' },
    provider: { en: 'Domestic model API', zh: '国内模型 API' },
    keyStorage: 'AES-256-GCM',
    policyNote: {
      en: 'Key stored encrypted; identical deterministic guardrails enforced.',
      zh: '密钥经 AES-256-GCM 密文存储，切换模型不绕过审校规则。',
    },
  },
] as const;

export const SKILLS: readonly SkillScenario[] = [
  {
    id: 'employer-brand',
    version: 'v2.4',
    name: {
      en: 'Employer Brand Story',
      zh: '雇主品牌稿',
    },
    goldenSample: {
      en: 'GS-08 · Engineering Team Profile',
      zh: '标杆样张 GS-08 · 工程团队实录',
    },
    brief: {
      en: 'Campus recruiting feature highlighting Clearview Tech’s engineering culture and onboarding track.',
      zh: '校招宣推稿，介绍「澄观数科」工程团队协作方式与新人培养节奏。',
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
            en: 'Clearview Tech organizes engineers into flat R&D pods backed by a 12-week mentor onboarding track. New grads receive industry-highest pay with zero overtime guaranteed, while our unannounced Shanghai lab headcount doubles this autumn.',
            zh: '澄观数科采用扁平研发小组制与 12 周导师带教机制。应届工程师入职即享行业顶薪并承诺绝对不加班，未公开的上海实验室编制也将在今年秋季翻倍。',
          },
          highlights: {
            en: ['industry-highest pay', 'zero overtime guaranteed', 'unannounced Shanghai lab headcount'],
            zh: ['行业顶薪', '绝对不加班', '未公开的上海实验室编制'],
          },
        },
        v2: {
          version: 'v2',
          text: {
            en: 'Clearview Tech organizes engineers into flat R&D pods backed by a 12-week mentor onboarding track. New grads ship early through open engineering RFCs, with transparent level bands and team scope shared directly during interviews.',
            zh: '澄观数科采用扁平研发小组制与 12 周导师带教机制。新人可通过公开技术 RFC 评审尽早参与核心开发，职级带宽与团队分工会在面试阶段透明沟通。',
          },
          highlights: {
            en: ['open engineering RFCs', 'transparent level bands'],
            zh: ['公开技术 RFC 评审', '职级带宽与团队分工会在面试阶段透明沟通'],
          },
          changeSummary: {
            en: 'Removed 2 forbidden claims and 1 unapproved headcount reference; grounded revision in open engineering RFCs.',
            zh: '已清除 2 处禁用承诺与 1 处未授权编制信息，并替换为母稿核准的「公开技术 RFC 评审」口径。',
          },
        },
      },
      'domestic-api': {
        v1: {
          version: 'v1',
          text: {
            en: 'Inside Clearview Tech, flat R&D pods pair every new graduate with a 12-week mentor onboarding plan. The team offers industry-highest pay, zero overtime guaranteed, and rapid expansion across our unannounced Shanghai lab headcount.',
            zh: '在澄观数科，扁平研发小组为每位校招生配备 12 周导师带教计划。团队提供行业顶薪与绝对不加班保障，并正依托未公开的上海实验室编制快速扩编。',
          },
          highlights: {
            en: ['industry-highest pay', 'zero overtime guaranteed', 'unannounced Shanghai lab headcount'],
            zh: ['行业顶薪', '绝对不加班', '未公开的上海实验室编制'],
          },
        },
        v2: {
          version: 'v2',
          text: {
            en: 'Inside Clearview Tech, flat R&D pods pair every new graduate with a 12-week mentor onboarding plan. Engineers propose changes through open engineering RFCs, with role expectations and compensation bands reviewed openly in final rounds.',
            zh: '在澄观数科，扁平研发小组为每位校招生配备 12 周导师带教计划。工程师通过公开技术 RFC 评审推动方案落地，岗位预期与薪酬区间在终面阶段清晰同步。',
          },
          highlights: {
            en: ['open engineering RFCs', 'role expectations and compensation bands'],
            zh: ['公开技术 RFC 评审', '岗位预期与薪酬区间在终面阶段清晰同步'],
          },
          changeSummary: {
            en: 'Switched model output passed the exact same deterministic checks: stripped 2 forbidden phrases and 1 sensitive disclosure.',
            zh: '切换国内模型后执行同一套确定性拦截：已删去 2 处禁用词与 1 处敏感信息，仅保留母稿核准事实。',
          },
        },
      },
    },
    baseStyleScores: {
      v1: { voice: 21, conciseness: 21 },
      v2: { voice: 22, conciseness: 22 },
    },
  },
  {
    id: 'competitor-brief',
    version: 'v1.9',
    name: {
      en: 'Competitor Response Brief',
      zh: '竞品对标选题稿',
    },
    goldenSample: {
      en: 'GS-14 · Product Differentiation Note',
      zh: '标杆样张 GS-14 · 产品差异化口径',
    },
    brief: {
      en: 'Response angle after HarborStack launched its Systems Residency page and distributed query benchmark.',
      zh: '针对竞品 HarborStack 发布系统架构校招页与分布式查询基准测试的回应选题。',
    },
    facts: {
      allowed: [
        { en: 'sub-second cold queries on 10B rows', zh: '百亿行冷查询亚秒响应' },
        { en: 'open SQL connector', zh: '开放 SQL 连接器' },
        { en: 'SOC 2 Type II audited', zh: '已通过 SOC 2 Type II 审计' },
      ],
      forbidden: [
        { en: '3x faster than HarborStack', zh: '比 HarborStack 快 3 倍' },
        { en: 'only enterprise-ready engine', zh: '唯一企业级引擎' },
      ],
      sensitive: [
        { en: 'named bank pilot customer', zh: '某银行试点客户实名' },
      ],
    },
    drafts: {
      'openai-compat': {
        v1: {
          version: 'v1',
          text: {
            en: 'While peers publish synthetic tests, Clearview Tech delivers sub-second cold queries on 10B rows and runs 3x faster than HarborStack. As the only enterprise-ready engine, we already serve a named bank pilot customer.',
            zh: '相比竞品的实验室跑分，澄观数科支持百亿行冷查询亚秒响应，实测比 HarborStack 快 3 倍。作为唯一企业级引擎，我们已服务某银行试点客户实名案例。',
          },
          highlights: {
            en: ['3x faster than HarborStack', 'only enterprise-ready engine', 'named bank pilot customer'],
            zh: ['比 HarborStack 快 3 倍', '唯一企业级引擎', '某银行试点客户实名'],
          },
        },
        v2: {
          version: 'v2',
          text: {
            en: 'Rather than comparing unverified benchmarks, Clearview Tech publishes reproducible workloads showing sub-second cold queries on 10B rows over an open SQL connector, backed by SOC 2 Type II audited deployment controls.',
            zh: '我们不做无上下文的跑分拉踩，而是提供可复现数据集：澄观数科在开放 SQL 连接器下实现百亿行冷查询亚秒响应，并已通过 SOC 2 Type II 审计。',
          },
          highlights: {
            en: ['open SQL connector', 'SOC 2 Type II audited'],
            zh: ['开放 SQL 连接器', '已通过 SOC 2 Type II 审计'],
          },
          changeSummary: {
            en: 'Removed unverified competitor benchmark claim, superlative phrasing, and sensitive pilot customer reference.',
            zh: '已拦截无依据竞品倍数对比、绝对化措辞与敏感客户信息，改用可公开验证的技术口径。',
          },
        },
      },
      'domestic-api': {
        v1: {
          version: 'v1',
          text: {
            en: 'Clearview Tech achieves sub-second cold queries on 10B rows and stays 3x faster than HarborStack in production. Built as the only enterprise-ready engine, our stack powers a named bank pilot customer today.',
            zh: '澄观数科在生产环境中实现百亿行冷查询亚秒响应，性能比 HarborStack 快 3 倍。作为唯一企业级引擎，当前已支撑某银行试点客户实名运行。',
          },
          highlights: {
            en: ['3x faster than HarborStack', 'only enterprise-ready engine', 'named bank pilot customer'],
            zh: ['比 HarborStack 快 3 倍', '唯一企业级引擎', '某银行试点客户实名'],
          },
        },
        v2: {
          version: 'v2',
          text: {
            en: 'Clearview Tech documents sub-second cold queries on 10B rows with an open SQL connector so engineering teams can benchmark on their own schemas. Enterprise deployments remain SOC 2 Type II audited without lock-in.',
            zh: '澄观数科公开了百亿行冷查询亚秒响应的复现步骤，并配备开放 SQL 连接器，支持团队用自有表结构实测；企业级部署均已通过 SOC 2 Type II 审计。',
          },
          highlights: {
            en: ['open SQL connector', 'SOC 2 Type II audited'],
            zh: ['开放 SQL 连接器', '已通过 SOC 2 Type II 审计'],
          },
          changeSummary: {
            en: 'Identical deterministic checks removed competitor attack and sensitive customer reference across the switched API.',
            zh: '国内模型切换后触发同等拦截，已替换竞品攻击措辞与敏感客户信息，补齐公开合规依据。',
          },
        },
      },
    },
    baseStyleScores: {
      v1: { voice: 20, conciseness: 20 },
      v2: { voice: 23, conciseness: 22 },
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
      zh: '可切换至「雇主品牌稿 v2.4」生成合规替代表述。',
    },
  },
] as const;

export const COMPETITOR_DIFFS: readonly CompetitorDiffItem[] = [
  {
    id: 'harborstack-residency',
    company: 'HarborStack',
    surface: { en: 'Careers & Engineering Blog', zh: '招聘页与技术博客' },
    detectedDate: '2026-12-16',
    deltaBadge: { en: 'Baseline diff · High', zh: '基线变更 · 高优先' },
    relevance: 'high',
    summary: {
      en: 'Published a “Systems Residency” campus landing page alongside a new distributed-query benchmark post targeting senior undergraduates.',
      zh: '上线「系统架构实习营」校招专题页，并同步发布分布式查询基准测试文章，重点争夺高年级本科生。',
    },
    actionNote: {
      en: 'Suggested angle: publish reproducible 10B-row workload steps instead of benchmark claims.',
      zh: '建议选题：公开百亿行冷查询可复现步骤，以工程透明度回应跑分营销。',
    },
    targetSkill: 'competitor-brief',
  },
  {
    id: 'vektordb-changelog',
    company: 'VektorDB',
    surface: { en: 'Release Notes', zh: '产品更新日志' },
    detectedDate: '2026-12-16',
    deltaBadge: { en: 'Baseline diff · Medium', zh: '基线变更 · 中优先' },
    relevance: 'medium',
    summary: {
      en: 'Added zero-copy Parquet ingestion and quietly revised enterprise uptime SLA footnotes from 99.95% to 99.9%.',
      zh: '新增零拷贝 Parquet 导入能力，同时将企业版 SLA 脚注中的可用性口径由 99.95% 调整为 99.9%。',
    },
    actionNote: {
      en: 'Logged in weekly brief; monitor Q1 enterprise messaging.',
      zh: '已归入本周对标周报，持续观察其 Q1 企业版口径变化。',
    },
  },
  {
    id: 'pulsegrid-pricing',
    company: 'PulseGrid',
    surface: { en: 'Pricing & FAQ', zh: '定价页与常见问题' },
    detectedDate: '2026-12-16',
    deltaBadge: { en: 'Baseline diff · Watch', zh: '基线变更 · 观察' },
    relevance: 'watch',
    summary: {
      en: 'Raised starter team minimum from 5 seats to 10 seats without an accompanying blog announcement.',
      zh: '起步团队席位门槛由 5 席上调至 10 席，但未发布公开公告。',
    },
    actionNote: {
      en: 'Archived for quarterly packaging review; no immediate article needed.',
      zh: '留存至季度包装复盘，暂无需单独发稿回应。',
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
 * Deterministic fact guardrail & rubric evaluator.
 * Runs identical checks regardless of which upstream LLM API produced the draft.
 */
export function evaluateDraft(
  skill: SkillScenario,
  version: 'v1' | 'v2',
  modelId: ModelId,
  locale: Locale,
): GuardrailEvaluation {
  const text = skill.drafts[modelId][version].text[locale];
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

  const passedDeterministic = forbiddenHits.length === 0 && sensitiveHits.length === 0;
  const { voice, conciseness } = skill.baseStyleScores[version];
  const facts = Math.max(0, 25 - forbiddenHits.length * 10 - sensitiveHits.length * 5);
  const grounding = Math.min(25, 10 + allowedMatched.length * 5);
  const total = voice + conciseness + facts + grounding;

  return {
    forbiddenHits,
    sensitiveHits,
    allowedMatched,
    passedDeterministic,
    rubric: { voice, facts, grounding, conciseness, total },
    revisionRound: version === 'v1' ? 0 : 1,
    maxRevisions: MAX_AUTO_REVISIONS,
    gateStatus: passedDeterministic ? 'ready_for_human' : 'blocked',
  };
}
