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

describe('Enterprise Content Agent multi-agent orchestration & guardrails', () => {
  it('blocks forbidden facts, sensitive disclosures, and flags AI cliches identically across model APIs', () => {
    for (const skill of SKILLS) {
      for (const locale of ['en', 'zh'] as const) {
        const openaiV1 = evaluateDraft(skill, 'v1', 'openai-compat', locale);
        const domesticV1 = evaluateDraft(skill, 'v1', 'domestic-api', locale);

        expect(openaiV1.passedDeterministic).toBe(false);
        expect(domesticV1.passedDeterministic).toBe(false);
        expect(openaiV1.gateStatus).toBe('blocked');
        expect(domesticV1.gateStatus).toBe('blocked');
        expect(openaiV1.forbiddenHits).toHaveLength(skill.facts.forbidden.length);
        expect(domesticV1.forbiddenHits).toHaveLength(skill.facts.forbidden.length);
        expect(openaiV1.sensitiveHits).toHaveLength(skill.facts.sensitive.length);
        expect(domesticV1.sensitiveHits).toHaveLength(skill.facts.sensitive.length);
        expect(openaiV1.templateClicheHits.length).toBeGreaterThan(0);
      }
    }
  });

  it('clears deterministic checks and AI cliches after Primary Agent revision + De-AI Skill', () => {
    for (const skill of SKILLS) {
      for (const model of MODELS) {
        for (const locale of ['en', 'zh'] as const) {
          const v1 = evaluateDraft(skill, 'v1', model.id, locale);
          const v2 = evaluateDraft(skill, 'v2', model.id, locale);

          expect(v2.passedDeterministic).toBe(true);
          expect(v2.forbiddenHits).toEqual([]);
          expect(v2.sensitiveHits).toEqual([]);
          expect(v2.templateClicheHits).toEqual([]);
          expect(v2.score.total).toBeGreaterThan(v1.score.total);
          expect(v2.score.total).toBeGreaterThanOrEqual(90);
          expect(v2.revisionRound).toBeLessThanOrEqual(MAX_AUTO_REVISIONS);
          expect(v2.gateStatus).toBe('ready_for_human');
        }
      }
    }
  });

  it('covers competitor + major-tech monitoring proposals, human adoption targets, and escaped HTML output', () => {
    expect(MONITORED_PAGE_COUNT).toBe(13);
    expect(MONITOR_PROPOSALS.map((p) => p.priority)).toEqual(['P0', 'P1', 'P2']);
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
    expect(serialized).not.toMatch(/[employer]|[employer]|幻方|九坤|明汯|灵均|notion\.com|gabriel-finance/i);
  });
});
