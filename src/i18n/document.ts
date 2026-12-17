import { parse, serialize, type DefaultTreeAdapterMap } from 'parse5';
import messages from './zh.json';

const zh: Record<string, string> = messages;
const term = (key: string) => Object.hasOwn(zh, key) ? zh[key] : key;

// The reports reuse the same sentences for hundreds of observations.
// Preserve source values, units, ids, and numeric data used for sorting.
export function translate(key: string): string {
  if (Object.hasOwn(zh, key)) return zh[key];
  return key
    .replace(/^(.+), ([A-Z]{2}), (\w{3}) 2018: ([.\d]+%) on time, (n=\d+)$/, (_, name, state, month, rate, n) =>
      term(name) + '，' + state + '，2018 年 ' + term(month) + '准时率 ' + rate + '，' + n)
    .replace(/^([A-Z][a-z]{2})(?=: | · 201[78])/, term)
    .replace(/(\d+) eligible orders · low reviews ([.\d]+%) \/ (\d+) reviews/, '$1 单符合条件 · $3 条评价中低分占 $2')
    .replace(/^(.*) × ([A-Z]{2}): monthly values$/, (_, name, state) => term(name + ' × ' + state) + '月度数据')
    .replace(/([+−-])([\d.]+) pp YoY/, (_, sign, delta) => '同比' + (sign === '+' ? '上升' : '下降') + delta + ' 个百分点')
    .replace(/^(.+?) (20\d\d): (.+)$/, (_, metric, year, value) =>
      year + ' 年' + term(metric) + ' ' + value.replace(' percent', '%').replace(/^€(.*) million$/, '$1 百万欧元'))
    .replace(/^(.+?) (· FY\d{4}.*|change: .*million)$/, (_, scope, change) =>
      term(scope) + ' ' + change.replace(/change: /i, '变动 ').replace(' million','m'))
    .replace(/([+−-]?[\d.]+%) vs ’(\d\d)/, '较 20$2 年 $1')
    .replace(/ pts$/, ' 点')
    .replace(/ gap · /, ' 价差 · ');
}

const attributes = new Set(['alt','title','aria-label','aria-valuetext','data-caption','data-copy','data-readout','data-sort-label','data-tooltip']);
const recordFields = new Set(['month','label','readout','deltaText','gapText','gapPts','heading','questionBefore','reframe']);
function localizedRecords(json: string) {
  return JSON.stringify(JSON.parse(json, (field, value) =>
    typeof value === 'string' && (recordFields.has(field) || /^\d+$/.test(field)) ? translate(value) : value))
    .replaceAll('<','\\u003c');
}

function visit(node: DefaultTreeAdapterMap['node']) {
  if (node.nodeName === '#text' && 'value' in node) {
    const source = node.value.trim();
    if (!source) return;
    const translated = translate(source.replace(/\s+/g, ' '));
    if (translated === source) return;
    if (node.parentNode && 'tagName' in node.parentNode && /^h[1-3]$/.test(node.parentNode.tagName)) {
      node.value = translated;
      return;
    }
    node.value = /^[。，、]/.test(translated)
      ? translated
      : node.value.replace(source, () => translated);
  }
  if ('tagName' in node) {
    const has = (name:string) => node.attrs.some(a => a.name === name);
    if (node.tagName === 'style' || has('data-language')) return;
    if (node.tagName === 'script') {
      if (has('data-arc-data') || has('data-portrait-values')) {
        for (const child of node.childNodes) if ('value' in child) child.value = localizedRecords(child.value);
      }
      return;
    }
    for (const attr of node.attrs) {
      if (attributes.has(attr.name) || (node.tagName === 'meta' && attr.name === 'content')) {
        attr.value = translate(attr.value.trim().replace(/\s+/g, ' '));
      } else if (node.tagName === 'a' && attr.name === 'href' && /^\/($|#|work\/[^/]+\/($|#))/.test(attr.value)) {
        attr.value = '/zh' + attr.value;
      } else if (['data-chart-records','data-chart-rows','data-records'].includes(attr.name)) {
        attr.value = localizedRecords(attr.value);
      }
    }
  }
  if ('childNodes' in node) node.childNodes.forEach(visit);
}

export function localizeDocument(html: string): string {
  const page = parse(html);
  visit(page);
  return serialize(page);
}
