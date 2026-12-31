import { describe, expect, it } from 'vitest';
import { isP2p, postHref, resolveContentHref, subcategoryHref, listingPageHref } from './routes';
import { hubAbsoluteUrl } from './seo';
import { validateSeries, type PostSummary } from './content';

const guide = { hub: 'invest', slug: 'ordinary-name', category: 'gold-and-alternatives', subcategory: 'p2p-lending' };
const blog = { ...guide, slug: 'p2p-named-blog', subcategory: 'gold' };
const tax = { ...guide, hub: 'tax', slug: 'p2p-lending-interest-tax' };
describe('native Invest routes', () => {
  it('classifies by owner and validated taxonomy, never slug text', () => {
    expect(isP2p(guide)).toBe(true);
    expect(isP2p(blog)).toBe(false);
    expect(isP2p(tax)).toBe(false);
    expect(postHref(guide)).toBe('/guides/invest/p2p/ordinary-name/');
    expect(postHref(blog)).toBe('/blog/invest/p2p-named-blog/');
    expect(hubAbsoluteUrl(postHref(guide))).toBe('https://oriz.in/guides/invest/p2p/ordinary-name/');
  });
  it('resolves both legacy forms without losing query or fragment', () => {
    const routes = new Map([[guide.slug, postHref(guide)], [blog.slug, postHref(blog)]]);
    for (const prefix of ['/blog/', '/blog/invest/', 'https://oriz.in/blog/invest/']) {
      for (const slash of ['', '/']) expect(resolveContentHref(`${prefix}ordinary-name${slash}?q=a%20b#heading`, routes).href).toBe('/guides/invest/p2p/ordinary-name/?q=a%20b#heading');
    }
    for (const href of ['/blog/tax/p2p-lending-interest-tax/?q=x#h', '/blog/unknown/', '/guides/invest/p2p/ordinary-name/', '#part', 'https://example.org/blog/ordinary-name/']) expect(resolveContentHref(href, routes).href).toBe(href);
    expect(resolveContentHref('../ordinary-name.md?q=x#part', routes).href).toBe('/guides/invest/p2p/ordinary-name/?q=x#part');
  });
  it('rejects ambiguous or nonpositive authored series order', () => {
    const record = (slug: string, order: number, title = 'P2P course') => ({ ...guide, slug, series: { id: 'p2p-lending', title, order } }) as PostSummary;
    expect(() => validateSeries([record('first', 1), record('second', 1)])).toThrow(/Conflicting series/);
    expect(() => validateSeries([record('first', 0)])).toThrow(/Invalid series/);
    expect(() => validateSeries([record('first', 1.5)])).toThrow(/Invalid series/);
    expect(() => validateSeries([record('first', 1), record('second', 2, 'Different course')])).toThrow(/Conflicting series/);
  });
  it('keeps category pagination qualified and P2P topic links canonical', () => {
    expect(subcategoryHref('gold-and-alternatives', 'p2p-lending')).toBe('/guides/invest/p2p/');
    expect(listingPageHref('/blog/invest/posts/', 2)).toBe('/blog/invest/posts/page/2/');
  });
});
