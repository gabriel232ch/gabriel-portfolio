import { describe, expect, it } from 'vitest';
import {
  BRAND_QA_ITEMS,
  COMPETITOR_DIFFS,
  MAX_AUTO_REVISIONS,
  MODELS,
  MONITORED_PAGE_COUNT,
  SKILLS,
  evaluateDraft,
  getSkill,
} from '../../src/lib/content-agent';

describe('Enterprise Content Agent deterministic guardrails', () => {
  it('blocks forbidden and sensitive facts identically across switched model APIs', () => {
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
      }
    }
  });

  it('clears deterministic checks after targeted auto-revision and routes to human review', () => {
    for (const skill of SKILLS) {
      for (const model of MODELS) {
        for (const locale of ['en', 'zh'] as const) {
          const v1 = evaluateDraft(skill, 'v1', model.id, locale);
          const v2 = evaluateDraft(skill, 'v2', model.id, locale);

          expect(v2.passedDeterministic).toBe(true);
          expect(v2.forbiddenHits).toEqual([]);
          expect(v2.sensitiveHits).toEqual([]);
          expect(v2.allowedMatched.length).toBeGreaterThanOrEqual(2);
          expect(v2.rubric.total).toBeGreaterThan(v1.rubric.total);
          expect(v2.rubric.total).toBeGreaterThanOrEqual(90);
          expect(v2.revisionRound).toBe(1);
          expect(v2.revisionRound).toBeLessThanOrEqual(MAX_AUTO_REVISIONS);
          expect(v2.gateStatus).toBe('ready_for_human');
        }
      }
    }
  });

  it('covers grounded Q&A, missing-fact refusal, and weekly 13-page competitor diff conversion', () => {
    expect(MONITORED_PAGE_COUNT).toBe(13);
    expect(BRAND_QA_ITEMS.map((item) => item.status)).toEqual(['grounded', 'missing', 'blocked']);
    const convertible = COMPETITOR_DIFFS.find((item) => item.targetSkill);
    expect(convertible).toBeDefined();
    expect(getSkill(convertible!.targetSkill!).id).toBe('competitor-brief');
  });

  it('contains zero real employer names, quant competitors, or L3 commercial identifiers', () => {
    const serialized = JSON.stringify({ MODELS, SKILLS, BRAND_QA_ITEMS, COMPETITOR_DIFFS });
    expect(serialized).not.toMatch(/[employer]|[employer]|幻方|九坤|明汯|灵均|notion\.com|gabriel-finance/i);
  });
});
