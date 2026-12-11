export const appName = 'The Roger Protocol';
export const docsRoute = '/';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';
export const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.CF_PAGES_URL ?? "http://localhost:3000"

// fill this with your actual GitHub info, for example:
export const gitConfig = {
  user: 'roger-protocol',
  repo: 'roger-specs',
  branch: 'main',
};
