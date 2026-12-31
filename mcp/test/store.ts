import path from 'node:path';
import fs from 'node:fs';
import { KnowledgeStore } from '../src/knowledge/store.ts';
import { ROOT } from './dom.ts';

/** The knowledge base built by `npm run mcp:knowledge`. */
export const loadStore = () => {
  const file = path.join(ROOT, 'mcp/generated/knowledge.json');
  if (!fs.existsSync(file)) throw new Error('Run `npm run mcp:knowledge` first.');
  return new KnowledgeStore(JSON.parse(fs.readFileSync(file, 'utf8')));
};
