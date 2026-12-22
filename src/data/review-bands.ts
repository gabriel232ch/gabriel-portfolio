import { olistResearch } from './olist-research';

// One selected answer per reviewed order. Creation date and low-score incidence
// answer different questions and are deliberately excluded from this calculation.
const definitions = [
  ['late1_2', '1–2', '1–2 days late'],
  ['late3_7', '3–7', '3–7 days late'],
  ['late8plus', '8+', 'at least 8 days late'],
] as const;
export const reviewBands = definitions.map(([band, label, condition]) => {
  const row = olistResearch['review_timing.csv'].find(entry => entry.band === band);
  if (!row || !row.reviewed || row.answered_before_delivery > row.reviewed) {
    throw new Error('Invalid review timing denominator for ' + band);
  }
  const { answered_before_delivery: answers, reviewed } = row;
  const percent = (100 * answers / reviewed).toFixed(2);
  const sentence = band === 'late8plus'
    ? `Orders doubled in Jan–Aug 2018 while on-time delivery slipped; for orders ${condition}, ${answers.toLocaleString('en-US')} of ${reviewed.toLocaleString('en-US')} selected reviews (${percent}%) were submitted before delivery.`
    : band === 'late1_2'
      ? `For orders ${condition}, only ${answers.toLocaleString('en-US')} of ${reviewed.toLocaleString('en-US')} selected reviews (${percent}%) were submitted before delivery.`
      : `For orders ${condition}, ${answers.toLocaleString('en-US')} of ${reviewed.toLocaleString('en-US')} selected reviews (${percent}%) were submitted before delivery.`;
  return {
    band, label, condition, answers, reviewed,
    percent,
    sentence,
  };
});
