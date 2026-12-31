import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { inspectPackageJson, type ProjectInfo } from './analysis/project.ts';
import { startHttp } from './http.ts';
import { KnowledgeStore } from './knowledge/store.ts';
import { createLogger, isLogLevel } from './logger.ts';
import { createServer } from './server.ts';

const HELP = `meticulous-ui MCP server

Usage:
  npx -y meticulous-ui mcp                 Start over STDIO, for a local AI client
  npx -y meticulous-ui mcp --http          Start over Streamable HTTP, at /mcp

Options:
  --project <folder>       Read package.json in this folder, and the installed version of
                           meticulous-ui, to match answers to the project. STDIO only.
  --http                   Use HTTP
  --port <number>          HTTP port. Default: PORT, or 3333
  --host <address>         HTTP address. Default: 127.0.0.1
  --allow-origin <origin>  Browser origin that may call the server. Repeatable, or "*"
  --log <level>            silent, error, info or debug. Default: error. Logs go to stderr
  --version, --help

Without --project the server reads no files of yours. It never writes files and
makes no outgoing connections.
`;

const fail = (message: string): never => {
  process.stderr.write(`${message}\n`);
  process.exit(1);
};

const loadStore = () => {
  const here = import.meta.dirname ?? path.dirname(new URL(import.meta.url).pathname);
  // Beside the bundle when published, in mcp/generated when run from source.
  const file = [path.join(here, 'knowledge.json'), path.join(here, '../generated/knowledge.json')].find((f) => fs.existsSync(f));
  if (!file) return fail('knowledge.json is missing. Reinstall meticulous-ui, or run `npm run mcp:knowledge` in the repository.');
  return new KnowledgeStore(JSON.parse(fs.readFileSync(file, 'utf8')));
};

const readProject = (folder: string, store: KnowledgeStore): ProjectInfo => {
  const read = (p: string) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : undefined);
  const manifest = read(path.join(folder, 'package.json')) ?? fail(`No package.json in ${folder}`);
  const installed = read(path.join(folder, 'node_modules/meticulous-ui/package.json'));
  return inspectPackageJson(manifest, store, installed && JSON.parse(installed).version);
};

const parse = () => {
  try {
    return parseArgs({
      allowPositionals: true,
      options: {
        project: { type: 'string' }, http: { type: 'boolean' }, port: { type: 'string' }, host: { type: 'string' },
        'allow-origin': { type: 'string', multiple: true }, log: { type: 'string' }, version: { type: 'boolean' }, help: { type: 'boolean', short: 'h' },
      },
    });
  } catch (error) {
    return fail(`${(error as Error).message}\n\n${HELP}`);
  }
};

const main = async () => {
  const { values, positionals } = parse();
  if (values.help || (!positionals.length && !values.version)) return void process.stdout.write(HELP);
  if (positionals.length > 1 || (positionals[0] && positionals[0] !== 'mcp')) fail(`Unknown command: ${positionals.join(' ')}\n\n${HELP}`);
  const store = loadStore();
  if (values.version) return void process.stdout.write(`${store.version}\n`);

  const level = values.log ?? 'error';
  if (!isLogLevel(level)) return fail('--log must be silent, error, info or debug');
  const log = createLogger(level);

  if (values.http) {
    if (values.project) fail('--project works with STDIO only, so that an HTTP server never exposes details of a local project');
    const port = Number(values.port ?? process.env.PORT ?? 3333);
    if (!Number.isInteger(port) || port < 0 || port > 65535) fail('--port must be a number from 0 to 65535');
    const http = await startHttp({ store, log }, { port, host: values.host ?? '127.0.0.1', allowedOrigins: values['allow-origin'] ?? [] });
    const address = http.address();
    process.stderr.write(`meticulous-ui ${store.version} MCP server: http://${values.host ?? '127.0.0.1'}:${typeof address === 'object' ? address?.port : port}/mcp\n`);
    const stop = () => http.close(() => process.exit(0));
    process.once('SIGINT', stop);
    process.once('SIGTERM', stop);
    return;
  }

  const project = values.project ? readProject(path.resolve(values.project), store) : undefined;
  const server = createServer({ store, log, project });
  await server.connect(new StdioServerTransport());
  log.info(`meticulous-ui ${store.version} ready on STDIO`);
};

main().catch((error) => fail(`meticulous-ui mcp: ${error?.message ?? error}`));
