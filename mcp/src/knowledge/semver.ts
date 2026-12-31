/** `4.0.1` out of `^4.0.1`, `v4.0.1` or `4.x`. Undefined for tags, URLs and `*`. */
export const normalizeVersion = (input: string): string | undefined => {
  const m = /^[\s^~>=v]*(\d+)(?:\.(\d+|x|\*))?(?:\.(\d+|x|\*))?/.exec(input);
  if (!m) return undefined;
  const n = (s?: string) => (s && /^\d+$/.test(s) ? s : '0');
  return `${m[1]}.${n(m[2])}.${n(m[3])}`;
};

export const compareVersions = (a: string, b: string): number => {
  const [x, y] = [a, b].map((v) => v.split('-')[0].split('.').map(Number));
  for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
  return 0;
};
