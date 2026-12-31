export type LogLevel = 'silent' | 'error' | 'info' | 'debug';
const LEVELS: LogLevel[] = ['silent', 'error', 'info', 'debug'];

export interface Logger {
  error: (message: string, cause?: unknown) => void;
  info: (message: string) => void;
  debug: (message: string) => void;
}

/** Writes to stderr only. In STDIO mode stdout carries the protocol. */
export const createLogger = (level: LogLevel = 'error'): Logger => {
  const write = (at: LogLevel) => (message: string, cause?: unknown) => {
    if (LEVELS.indexOf(level) < LEVELS.indexOf(at)) return;
    const detail = cause instanceof Error ? `\n${cause.stack}` : cause ? ` ${String(cause)}` : '';
    process.stderr.write(`[meticulous-ui mcp] ${at}: ${message}${detail}\n`);
  };
  return { error: write('error'), info: write('info'), debug: write('debug') };
};

export const isLogLevel = (v: string): v is LogLevel => (LEVELS as string[]).includes(v);
