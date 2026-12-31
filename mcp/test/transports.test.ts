/** Runs the real command line program over both transports. MCP_CLI points it at a built file. */
import assert from 'node:assert/strict';
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { request } from 'node:http';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const CLI = process.env.MCP_CLI ?? path.resolve(import.meta.dirname, '../src/cli.ts');
const run = (...args: string[]) => spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8', input: '' });
const children: ChildProcess[] = [];
after(() => children.forEach((c) => c.kill()));

const startHttp = (...args: string[]) =>
  new Promise<string>((resolve, reject) => {
    const child = spawn(process.execPath, [CLI, 'mcp', '--http', '--port', '0', ...args], { stdio: ['ignore', 'ignore', 'pipe'] });
    children.push(child);
    let out = '';
    child.stderr!.on('data', (d) => {
      out += d;
      const url = /(http:\S+\/mcp)/.exec(out)?.[1];
      if (url) resolve(url);
    });
    child.once('exit', () => reject(new Error(`exited: ${out}`)));
  });
const raw = (url: string, options: { method?: string; headers?: Record<string, string>; body?: string } = {}) =>
  new Promise<{ status: number; headers: Record<string, any>; body: string }>((resolve, reject) => {
    const req = request(url, { method: options.method ?? 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', ...options.headers } }, (res) => {
      let body = '';
      res.on('data', (d) => (body += d)).on('end', () => resolve({ status: res.statusCode!, headers: res.headers, body }));
    });
    req.on('error', reject);
    req.end(options.body);
  });

test('STDIO: works end to end, and stdout carries only the protocol', async () => {
  const client = new Client({ name: 'test', version: '1.0.0' });
  const errors: Error[] = [];
  client.onerror = (e) => errors.push(e);
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [CLI, 'mcp', '--log', 'debug'], stderr: 'ignore' }));
  assert.equal((await client.listTools()).tools.length, 23);
  assert.ok(!(await client.callTool({ name: 'get_component_details', arguments: { name: 'Button' } })).isError);
  assert.equal((await client.callTool({ name: 'get_component_details', arguments: { name: 'Nope' } })).isError, true);
  assert.deepEqual(errors, []);
  await client.close();
});

test('STDIO: --project reads the installed version', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mui-mcp-'));
  fs.mkdirSync(path.join(dir, 'node_modules/meticulous-ui'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ dependencies: { 'meticulous-ui': '^3.12.0', react: '^18.0.0' } }));
  fs.writeFileSync(path.join(dir, 'node_modules/meticulous-ui/package.json'), JSON.stringify({ version: '3.12.4' }));
  const client = new Client({ name: 'test', version: '1.0.0' });
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [CLI, 'mcp', '--project', dir], stderr: 'ignore' }));
  const r = (await client.callTool({ name: 'inspect_project', arguments: {} })) as any;
  assert.equal(r.structuredContent.project.meticulousUi.version, '3.12.4');
  await client.close();
  fs.rmSync(dir, { recursive: true });
});

test('HTTP: works end to end, with clients in parallel', async () => {
  const url = await startHttp();
  await Promise.all(Array.from({ length: 8 }, async (_, i) => {
    const client = new Client({ name: `test${i}`, version: '1.0.0' });
    await client.connect(new StreamableHTTPClientTransport(new URL(url)));
    const r = (await client.callTool({ name: 'search_library', arguments: { query: 'modal' } })) as any;
    assert.equal(r.structuredContent.results[0].name, 'Modal');
    assert.ok((await client.readResource({ uri: 'meticulous://hooks' })).contents.length);
    await client.close();
  }));
});

test('HTTP: health, errors and access rules', async () => {
  const url = await startHttp('--allow-origin', 'https://good.example');
  const body = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' });
  const status = async (o: Parameters<typeof raw>[1], u = url) => (await raw(u, o)).status;
  assert.equal(await status({ method: 'GET' }, url.replace('/mcp', '/health')), 200);
  assert.equal(await status({ method: 'GET' }, url.replace('/mcp', '/etc')), 404);
  assert.equal(await status({ method: 'GET' }), 405);
  assert.equal(await status({ method: 'DELETE' }), 405);
  assert.equal(await status({ body: '{oops' }), 400);
  assert.equal(await status({ body: `"${'x'.repeat(1024 * 1024 + 1)}"` }), 413);
  assert.equal(await status({ body }), 200);
  assert.equal(await status({ body, headers: { host: 'evil.example' } }), 403, 'DNS rebinding');
  assert.equal(await status({ body, headers: { origin: 'https://evil.example' } }), 403);
  const good = await raw(url, { body, headers: { origin: 'https://good.example' } });
  assert.equal(good.status, 200);
  assert.equal(good.headers['access-control-allow-origin'], 'https://good.example');
  assert.equal(await status({ method: 'OPTIONS', headers: { origin: 'https://good.example' } }), 204);
});

test('command line: help, version and mistakes', () => {
  assert.match(run().stdout, /Usage:/);
  assert.match(run('--help').stdout, /--project/);
  assert.match(run('--version').stdout, /^\d+\.\d+\.\d+\n$/);
  for (const [args, message] of [
    [['serve'], /Unknown command/], [['mcp', '--nope'], /nope/], [['mcp', '--log', 'loud'], /--log/], [['mcp', '--http', '--port', 'x'], /--port/],
    [['mcp', '--http', '--project', '.'], /STDIO only/], [['mcp', '--project', '/nonexistent'], /No package.json/],
  ] as const) {
    const r = run(...args);
    assert.equal(r.status, 1, args.join(' '));
    assert.match(r.stderr, message);
    assert.equal(r.stdout, '');
  }
});
