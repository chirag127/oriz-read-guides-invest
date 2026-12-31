export interface RoutePost { readonly hub: string; readonly slug: string; readonly category: string; readonly subcategory: string }
export const GUIDE_ROOT = '/guides/invest/p2p/';
export function isP2p(post: RoutePost): boolean {
  return post.hub === 'invest' && post.category === 'gold-and-alternatives' && post.subcategory === 'p2p-lending';
}
export function blogHref(path = '/'): string { return `/blog/invest/${path.replace(/^\/+/, '')}`; }
export function postHref(post: RoutePost): string { return isP2p(post) ? `${GUIDE_ROOT}${post.slug}/` : blogHref(`${post.slug}/`); }
export function categoryHref(category: string): string { return blogHref(`${category}/`); }
export function subcategoryHref(category: string, subcategory: string): string {
  return category === 'gold-and-alternatives' && subcategory === 'p2p-lending' ? GUIDE_ROOT : blogHref(`${category}/${subcategory}/`);
}
export function listingPageHref(base: string, page: number): string {
  const root = base.endsWith('/') ? base : `${base}/`;
  return page <= 1 ? root : `${root}page/${page}/`;
}
export function resolveContentHref(href: string, routes: ReadonlyMap<string, string>): { kind: 'internal' | 'external' | 'site'; href: string } {
  if (href.startsWith('#')) return { kind: 'site', href };
  const sameOrigin = href.startsWith('https://oriz.in/');
  if ((/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//')) && !sameOrigin) return { kind: 'external', href };
  const local = sameOrigin ? href.slice('https://oriz.in'.length) : href;
  const [, path = '', suffix = ''] = /^([^?#]*)(.*)$/.exec(local)!;
  const match = /^\/blog\/(?:invest\/)?([a-z0-9-]+)\/?$/.exec(path);
  const target = match && routes.get(match[1]!);
  if (target) return { kind: 'internal', href: `${target}${suffix}` };
  const markdown = !sameOrigin && !path.startsWith('/') ? /(?:^|\/)([a-z0-9-]+)\.mdx?$/.exec(path) : null;
  const markdownTarget = markdown && routes.get(markdown[1]!);
  if (markdownTarget) return { kind: 'internal', href: `${markdownTarget}${suffix}` };
  return { kind: 'site', href };
}
