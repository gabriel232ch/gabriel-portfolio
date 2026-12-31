import { describe, expect, it } from 'vitest';
import {
  BRAND_QA_ITEMS,
  MAX_AUTO_REVISIONS,
  MODELS,
  MONITORED_PAGE_COUNT,
  MONITOR_PROPOSALS,
  SKILLS,
  buildFinalHtml,
  evaluateDraft,
  getSkill,
} from '../../src/lib/content-agent';
import { findPrivateTerms } from '../../scripts/private-terms.mjs';

describe('Enterprise Content Agent multi-agent orchestration & cost-routing guardrails', () => {
  it('passes directly on flagship GPT-6.3 Astra while catching bare violations on low-cost DeepSeek-V4.1-Flash', () => {
    for (const skill of SKILLS) {
      for (const locale of ['en', 'zh'] as const) {
        const flagship = evaluateDraft(skill, 'v1', 'gpt-astra', locale);
        const lowCostBare = evaluateDraft(skill, 'v1', 'deepseek-flash', locale);

        expect(flagship.passedDeterministic).toBe(true);
        expect(flagship.gateStatus).toBe('ready_for_human');
        expect(flagship.totalScore).toBeGreaterThanOrEqual(90);

        expect(lowCostBare.passedDeterministic).toBe(false);
        expect(lowCostBare.gateStatus).toBe('blocked');
        expect(lowCostBare.forbiddenHits).toHaveLength(skill.facts.forbidden.length);
        expect(lowCostBare.sensitiveHits).toHaveLength(skill.facts.sensitive.length);
        expect(lowCostBare.templateClicheHits.length).toBeGreaterThan(0);
      }
    }
  });

  it('brings low-cost model output up to the same passing bar after Skills + Primary Agent revision', () => {
    for (const skill of SKILLS) {
      for (const locale of ['en', 'zh'] as const) {
        const flagship = evaluateDraft(skill, 'v1', 'gpt-astra', locale);
        const lowCostBare = evaluateDraft(skill, 'v1', 'deepseek-flash', locale);
        const lowCostWithSkill = evaluateDraft(skill, 'v2', 'deepseek-flash', locale);

        expect(lowCostWithSkill.passedDeterministic).toBe(true);
        expect(lowCostWithSkill.forbiddenHits).toEqual([]);
        expect(lowCostWithSkill.sensitiveHits).toEqual([]);
        expect(lowCostWithSkill.templateClicheHits).toEqual([]);
        expect(lowCostWithSkill.totalScore).toBeGreaterThan(lowCostBare.totalScore);
        expect(lowCostWithSkill.totalScore).toBe(flagship.totalScore);
        expect(lowCostWithSkill.revisionRound).toBeLessThanOrEqual(MAX_AUTO_REVISIONS);
      }
    }
  });

  it('covers peer + major-tech monitoring proposals, human adoption targets, and escaped HTML output', () => {
    expect(MONITORED_PAGE_COUNT).toBe(13);
    expect(MONITOR_PROPOSALS.map((p) => p.priority)).toEqual(['P0', 'P1']);
    expect(MONITOR_PROPOSALS[0].targetSkill).toBe('employer-brand');
    expect(MONITOR_PROPOSALS[1].targetSkill).toBe('benefits-transparency');
    expect(BRAND_QA_ITEMS.map((item) => item.status)).toEqual(['grounded', 'missing', 'blocked']);

    const skill = getSkill('employer-brand');
    const html = buildFinalHtml(skill, 'Safe copy <script>alert(1)</script>', 'en');
    expect(html).toContain('data-fixed-asset="asset-pod-banner"');
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('contains zero real employer names, quant competitors, or L3 commercial identifiers', () => {
    const serialized = JSON.stringify({ MODELS, SKILLS, BRAND_QA_ITEMS, MONITOR_PROPOSALS });
    expect(findPrivateTerms(serialized)).toEqual([]);
    expect(serialized).not.toMatch(/幻方|九坤|明汯|灵均|notion\.com|gabriel-finance/i);
  });
});
