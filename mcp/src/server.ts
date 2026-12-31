import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { KnowledgeStore } from './knowledge/store.ts';
import { registerPrompts } from './prompts.ts';
import { registerResources } from './resources.ts';
import { registerTools, type Context } from './tools/define.ts';
import { tools } from './tools/index.ts';

/** Rendered resources, shared by every server instance that uses the same store. */
const caches = new WeakMap<KnowledgeStore, Map<string, string>>();

export const createServer = (context: Context): McpServer => {
  const { store } = context;
  const server = new McpServer(
    { name: 'meticulous-ui', title: 'Meticulous UI', version: store.version, websiteUrl: store.knowledge.library.documentation },
    {
      instructions: `Knowledge of the React library meticulous-ui ${store.version}: ${store.components.size} components, hooks, utilities, ${store.icons.size} icons, palettes and tokens. Everything here was extracted from the library's source.
Use search_library or recommend_components to find things, get_component_details before using a component, and validate_component_usage on finished code. Do not use an export, prop or icon that these tools do not return.
The app needs one RootComponent around it. There is no Toast.success(): render ToastContainer.`,
    }
  );
  registerTools(server, tools, context);
  if (!caches.has(store)) caches.set(store, new Map());
  registerResources(server, store, caches.get(store)!);
  registerPrompts(server, store);
  return server;
};
