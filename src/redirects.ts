// Old addresses and where they lead since FXR-3988 (language-neutral paths; `/de` is added by the
// caller). Source for the redirect pages and for the nginx lines in anhaenge/FXR-4104/nginx.md.
export const REDIRECTS: Record<string, string> = {
  '/features': '/docs',
  '/product': '/docs',
  '/product/accounts': '/docs/one-trade-many-accounts',
  '/product/protection': '/docs/warning-before-sending',
  '/product/journal': '/docs/journal',
  '/product/charts': '/docs/charts',
  '/product/indicators': '/docs/charts#indicators',
  '/product/workspaces': '/docs/charts#layouts',
  '/product/planning': '/docs/planning',
  '/product/alerts': '/docs/alerts',
  '/product/metrics': '/docs/metrics-in-r',
  '/product/backtesting': '/docs/replay-and-backtest',
  '/product/start': '/docs/first-steps',
  '/methodology': '/docs/what-is-r#process',
  '/manifesto': '/docs/what-is-r#no-money',
};

export function redirectTarget(path: string): string {
  const target = REDIRECTS[path];
  if (!target) throw new Error(`redirects: no target for ${path}.`);
  return target;
}
