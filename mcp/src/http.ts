import { createServer as createHttpServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { createServer } from './server.ts';
import type { Context } from './tools/define.ts';

export interface HttpOptions {
  host: string;
  port: number;
  /** Browser origins allowed to call the server. `*` allows all. */
  allowedOrigins: string[];
}

const MAX_BODY = 1024 * 1024;
const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;

class HttpError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const readBody = async (req: IncomingMessage): Promise<unknown> => {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new HttpError(413, 'Request body is larger than 1 MB');
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new HttpError(400, 'Request body is not valid JSON');
  }
};

/**
 * Streamable HTTP without sessions. Each request gets its own server object over the shared
 * knowledge base, so instances can be scaled or restarted freely.
 */
export const startHttp = (context: Context, options: HttpOptions): Promise<Server> => {
  const isLocal = LOCAL.test(options.host === '::1' ? '[::1]' : options.host);
  const json = (res: ServerResponse, status: number, body: unknown) => {
    res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body));
  };
  const fail = (res: ServerResponse, status: number, message: string) =>
    json(res, status, { jsonrpc: '2.0', error: { code: status >= 500 ? -32603 : -32600, message }, id: null });

  const isAllowedOrigin = (origin: string) => {
    if (options.allowedOrigins.includes('*') || options.allowedOrigins.includes(origin)) return true;
    try {
      return isLocal && LOCAL.test(new URL(origin).host);
    } catch {
      return false;
    }
  };

  const handle = async (req: IncomingMessage, res: ServerResponse) => {
    // A web page can point its own domain at 127.0.0.1. The Host header gives that away.
    if (isLocal && !LOCAL.test(req.headers.host ?? '')) return fail(res, 403, 'Host is not allowed');
    const { origin } = req.headers;
    if (origin) {
      if (!isAllowedOrigin(origin)) return fail(res, 403, 'Origin is not allowed');
      res.setHeader('access-control-allow-origin', origin);
      res.setHeader('vary', 'origin');
      res.setHeader('access-control-allow-methods', 'POST, OPTIONS');
      res.setHeader('access-control-allow-headers', 'content-type, accept, mcp-protocol-version, mcp-session-id');
    }
    if (req.method === 'OPTIONS') return void res.writeHead(204).end();

    const { pathname } = new URL(req.url ?? '/', 'http://localhost');
    if (pathname === '/health') return json(res, 200, { status: 'ok', version: context.store.version });
    if (pathname !== '/mcp') return fail(res, 404, 'Not found. The endpoint is POST /mcp');
    if (req.method !== 'POST') {
      res.setHeader('allow', 'POST, OPTIONS');
      return fail(res, 405, 'This server keeps no sessions. Use POST');
    }

    const body = await readBody(req);
    const server = createServer(context);
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    res.on('close', () => {
      void transport.close();
      void server.close();
    });
    await server.connect(transport as never);
    await transport.handleRequest(req, res, body);
  };

  const http = createHttpServer((req, res) => {
    handle(req, res).catch((error) => {
      const status = error instanceof HttpError ? error.status : 500;
      if (status === 500) context.log.error('request failed', error);
      if (!res.headersSent) fail(res, status, status === 500 ? 'Internal error' : error.message);
      else res.end();
    });
  });
  http.requestTimeout = 30_000;
  return new Promise((resolve, reject) => {
    http.once('error', reject);
    http.listen(options.port, options.host, () => resolve(http));
  });
};
