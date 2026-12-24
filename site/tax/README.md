# Oriz Tax

The Oriz Tax blog hub, served at <https://oriz.in/blog/tax/>.
It covers income tax, capital gains, TDS and TCS, ITR filing, NRI tax and GST for individuals. India first.

## Where it lives

- This is `site/tax` in `chirag127/oriz-read-guides-invest`, not a separate repository.
- The area repository lives at `subs/oriz-read/subs/oriz-read-guides/subs/oriz-read-guides-invest` in `oriz-site`.
- Shared blog pages, redirects and cross-hub checks belong to the `oriz-read-guides` umbrella.

## Stack

- Astro static site with MDX and React islands.
- Served by an assets-only Cloudflare Worker.
- Shared shell and design packages are linked from `oriz-misc/subs/oriz-kit` in the family checkout.

## Commands

Run these commands from `site/tax`. The family checkout and linked shared packages are required; follow the `oriz-site` build prerequisites before building this package.

```sh
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm check:budget
pnpm check:files
```

Edit guides in `content/<category>/<subcategory>/<slug>.md`. The dev, build, typecheck and test commands generate ignored `.mdx` twins; do not edit those generated files. See `AGENTS.md` and the [area knowledge index](../../okf/index.md) for the rules.

## License

MIT
