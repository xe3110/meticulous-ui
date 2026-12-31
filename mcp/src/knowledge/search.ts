import { synonyms } from '../../curated/keywords.ts';

const STOP = new Set('a an and are as at be by can do for from get how i in into is it its me my of on or so that the then this to use using want need we what when where which with would you your should show make create build add component components react ui something some'.split(' '));

/** Light stemming: enough to match "sorting" with "sort" and "dates" with "date". */
const stem = (w: string): string => {
  if (w.length > 5 && w.endsWith('ing')) return w.slice(0, -3).replace(/([^ls])\1$/, '$1');
  if (w.length > 4 && w.endsWith('ies')) return `${w.slice(0, -3)}y`;
  if (w.length > 4 && w.endsWith('ed')) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return stem(w.slice(0, -1));
  // So that "delete", "deleted" and "deleting" agree.
  if (w.length > 4 && w.endsWith('e')) return w.slice(0, -1);
  return w;
};

export const tokenize = (text: string): string[] =>
  text
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 0)
    .map(stem);

const stemmedSynonyms = new Map(Object.entries(synonyms).map(([k, v]) => [stem(k), v]));

const STOP_STEMS = new Set([...STOP].flatMap((w) => [w, stem(w)]));

/** Splits names both ways: `FileUploader` matches "file", "uploader" and "fileuploader". */
const nameTokens = (name: string) => [...tokenize(name), stem(name.toLowerCase())];

export interface SearchField {
  text: string;
  weight: number;
  isName?: boolean;
}

export interface Hit<T> {
  item: T;
  score: number;
  /** Query words found in this item, for explaining the match. */
  matched: string[];
}

interface Entry<T> {
  item: T;
  weights: Map<string, number>;
  length: number;
  name: string;
}

/** BM25 over weighted fields, with synonym expansion at a lower weight. */
export class SearchIndex<T> {
  private readonly entries: Entry<T>[];
  private readonly idf = new Map<string, number>();
  private readonly avgLength: number;

  constructor(items: readonly T[], fields: (item: T) => SearchField[]) {
    this.entries = items.map((item) => {
      const weights = new Map<string, number>();
      let length = 0;
      let name = '';
      for (const f of fields(item)) {
        if (f.isName) name ||= f.text.toLowerCase();
        for (const t of f.isName ? nameTokens(f.text) : tokenize(f.text)) {
          weights.set(t, (weights.get(t) ?? 0) + f.weight);
          length++;
        }
      }
      return { item, weights, length, name };
    });
    this.avgLength = this.entries.reduce((n, e) => n + e.length, 0) / (this.entries.length || 1);
    const df = new Map<string, number>();
    for (const e of this.entries) for (const t of e.weights.keys()) df.set(t, (df.get(t) ?? 0) + 1);
    for (const [t, n] of df) this.idf.set(t, Math.log(1 + (this.entries.length - n + 0.5) / (n + 0.5)));
  }

  search(query: string, limit = 10): Hit<T>[] {
    const raw = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    const words = tokenize(query).filter((w) => !STOP_STEMS.has(w));
    const terms = new Map<string, { weight: number; from: string }>();
    const add = (t: string, weight: number, from: string) => {
      const prev = terms.get(t);
      if (!prev || prev.weight < weight) terms.set(t, { weight, from });
    };
    const meaningful = raw.filter((w) => !STOP.has(w));
    for (const w of words) add(w, 1, meaningful.find((r) => stem(r) === w) ?? w);
    for (const w of meaningful) for (const s of synonyms[w] ?? stemmedSynonyms.get(stem(w)) ?? []) add(stem(s), 0.6, w);
    if (words.length > 1) add(words.join(''), 0.8, words.join(' '));

    const phrase = query.trim().toLowerCase();
    const hits: Hit<T>[] = [];
    for (const e of this.entries) {
      let score = 0;
      const matched = new Set<string>();
      for (const [t, { weight, from }] of terms) {
        const tf = e.weights.get(t);
        if (!tf) continue;
        const norm = tf + 1.2 * (0.4 + 0.6 * (e.length / this.avgLength));
        score += weight * this.idf.get(t)! * ((tf * 2.2) / norm);
        matched.add(from);
      }
      if (e.name && e.name === phrase) score += 20;
      if (score > 0) hits.push({ item: e.item, score: score * (0.5 + matched.size / (2 * Math.max(words.length, 1))), matched: [...matched] });
    }
    return hits.sort((a, b) => b.score - a.score).slice(0, limit);
  }
}

/** Closest names by edit distance, for "did you mean". */
export const closest = (name: string, candidates: Iterable<string>, max = 1): string[] => {
  const target = name.toLowerCase();
  const bare = target.replace(/^(is|has|on|show|use)/, '');
  const scored: [string, number][] = [];
  for (const c of candidates) {
    const other = c.toLowerCase();
    let d = distance(target, other);
    if (bare && bare === other.replace(/^(is|has|on|show|use)/, '')) d = Math.min(d, 0.5);
    else if (target.length > 3 && other.length > 3 && (other.includes(target) || target.includes(other))) d = Math.min(d, 2);
    if (d <= Math.max(2, Math.floor(target.length / 3))) scored.push([c, d]);
  }
  return scored.sort((a, b) => a[1] - b[1]).slice(0, max).map(([c]) => c);
};

const distance = (a: string, b: string) => {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
};
