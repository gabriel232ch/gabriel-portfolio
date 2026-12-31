import { createHash } from 'node:crypto';

// Private terms are stored as hashes so that this public repository does not
// spell out what it is meant to keep off the site.
const terms = [
  { label: 'employer (Latin)', alphabet: /[a-z]+/g, length: 9, hash: '3e135931def5eec3aed6b61a4ec299b128b2b82b5076ee945d03d4abd7ea2b03' },
  { label: 'employer (Chinese)', alphabet: /[\u4e00-\u9fff]+/g, length: 2, hash: '321febaec46d7d290068f98c6df746443907cb547595f4f38ed87dd57c08fc4c' },
];
const digest = (/** @type {string} */ value) => createHash('sha256').update(value).digest('hex');

/**
 * Labels of the private terms that appear in the text, ignoring letter case.
 * @param {string} text
 * @returns {string[]}
 */
export function findPrivateTerms(text) {
  const source = text.normalize('NFKC').toLowerCase();
  return terms.filter(({ alphabet, length, hash }) => {
    const candidates = new Set();
    for (const [run] of source.matchAll(alphabet)) {
      for (let i = 0; i + length <= run.length; i += 1) candidates.add(run.slice(i, i + length));
    }
    return [...candidates].some((candidate) => digest(candidate) === hash);
  }).map(({ label }) => label);
}
