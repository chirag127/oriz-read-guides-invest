import { getAllPosts } from '~/lib/content';
import { allPostsListing, categoryListing, subcategoryListing, extraPages } from '~/lib/listing';
import { blogHref, postHref, listingPageHref } from '~/lib/routes';
import { CATEGORIES } from '~/lib/taxonomy';
import { hubAbsoluteUrl } from '~/lib/seo';

export function GET() {
  const paths = new Set([blogHref(), blogHref('glossary/'), '/guides/invest/', '/guides/invest/p2p/']);
  for (const post of getAllPosts()) paths.add(postHref(post));
  const listings = [allPostsListing(), ...CATEGORIES.flatMap(c => [categoryListing(c.slug)!, ...c.subcategories.map(s => subcategoryListing(c.slug, s.slug)!)])];
  for (const listing of listings) {
    if (!listing.posts.length || (listing.category === 'gold-and-alternatives' && listing.sub === 'p2p-lending')) continue;
    paths.add(listing.basePath);
    for (const page of extraPages(listing.posts.length)) paths.add(listingPageHref(listing.basePath, page));
  }
  const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...paths].map(path => `<url><loc>${escape(hubAbsoluteUrl(path))}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
