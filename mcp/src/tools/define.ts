import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { RequestError } from '../errors.ts';
import type { ProjectInfo } from '../analysis/project.ts';
import type { KnowledgeStore } from '../knowledge/store.ts';
import type { Logger } from '../logger.ts';

export interface Context {
  store: KnowledgeStore;
  log: Logger;
  /** Set when the server was started with `--project`. */
  project?: ProjectInfo;
}

export interface ToolResult {
  /** Markdown for the model. */
  text: string;
  /** Same facts as `text`, matching the output schema. */
  data: Record<string, unknown>;
}

export interface Tool<I extends z.ZodRawShape = z.ZodRawShape> {
  name: string;
  title: string;
  description: string;
  input: I;
  output: z.ZodRawShape;
  run: (args: z.infer<z.ZodObject<I>>, context: Context) => ToolResult;
}

/** Keeps the argument types of `run` in step with `input`. */
export const defineTool = <I extends z.ZodRawShape>(tool: Tool<I>) => tool as unknown as Tool;

export const registerTools = (server: McpServer, tools: Tool[], context: Context) => {
  for (const tool of tools)
    server.registerTool(
      tool.name,
      {
        title: tool.title,
        description: tool.description,
        inputSchema: tool.input,
        outputSchema: tool.output,
        // Every tool only reads the bundled knowledge base.
        annotations: { title: tool.title, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
      },
      (args: Record<string, unknown>) => {
        const started = performance.now();
        try {
          const { text, data } = tool.run(args as never, context);
          context.log.debug(`${tool.name} ${(performance.now() - started).toFixed(1)}ms`);
          // JSON drops undefined, which the output schema would otherwise reject.
          return { content: [{ type: 'text' as const, text }], structuredContent: JSON.parse(JSON.stringify(data)) };
        } catch (error) {
          const isExpected = error instanceof RequestError;
          if (!isExpected) context.log.error(`${tool.name} failed`, error);
          return { isError: true, content: [{ type: 'text' as const, text: isExpected ? (error as Error).message : `${tool.name} failed unexpectedly: ${(error as Error)?.message}` }] };
        }
      }
    );
};

// ── Shared schema parts ──────────────────────────────────────────────────────
export const query = z.string().trim().min(1).max(500);
export const code = z.string().min(1).max(200_000);
export const limit = (value: number, max = 50) => z.number().int().min(1).max(max).default(value).describe('How many results to return.');
export const version = z.string().max(40).optional().describe('meticulous-ui version in the project, such as "3.12.4". Defaults to the project version when known, otherwise the version this server describes.');
export const language = z.enum(['tsx', 'jsx']).default('tsx').describe('TypeScript or JavaScript output.');
export const imports = z.enum(['modular', 'root']).default('modular').describe('"modular" imports each item from its own path. "root" imports from "meticulous-ui" where possible. Match the project.');
export const records = z.array(z.record(z.string(), z.any()));
export const generatedOutput = {
  code: z.string(), language: z.string(), uses: z.array(z.string()), customCode: z.array(z.string()), notes: z.array(z.string()),
};
