import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createLogger } from '../src/logger.ts';
import { createServer } from '../src/server.ts';
import type { Context } from '../src/tools/define.ts';
import { loadStore } from './store.ts';

export const store = loadStore();

export const connect = async (extra: Partial<Context> = {}) => {
  const client = new Client({ name: 'test', version: '1.0.0' });
  const [a, b] = InMemoryTransport.createLinkedPair();
  await Promise.all([createServer({ store, log: createLogger('silent'), ...extra }).connect(a), client.connect(b)]);
  // The client checks structured results against each tool's output schema once it has listed the tools.
  await client.listTools();
  const call = async (name: string, args: Record<string, unknown> = {}) => {
    const r = await client.callTool({ name, arguments: args });
    return { isError: !!r.isError, text: (r.content as { text: string }[])[0].text, data: r.structuredContent as any };
  };
  return { client, call };
};
