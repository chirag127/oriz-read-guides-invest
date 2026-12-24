# Oriz Invest

India-first investing and personal finance guides, served at <https://oriz.in/blog/invest/>.

## Where this package lives

- This is `site/invest` in `chirag127/oriz-read-guides-invest`, not a separate repository.
- The area repository lives at `subs/oriz-read/subs/oriz-read-guides/subs/oriz-read-guides-invest` in `oriz-site`.
- Shared blog pages, redirects and cross-hub checks belong to the `oriz-read-guides` umbrella.
- The site uses Astro with MDX and React islands. Shared shell and design packages are linked from `oriz-misc/subs/oriz-kit` in the family checkout.

## Commands

Run these commands from `site/invest`. The family checkout and linked shared packages are required; follow the `oriz-site` build prerequisites before building this package.

| Job | Command |
| --- | --- |
| Install | `pnpm install` |
| Type-check | `pnpm typecheck` |
| Lint | `pnpm lint` |
| Unit tests | `pnpm test` |
| Build | `pnpm build` |
| JS budget | `pnpm check:budget` |
| Local preview | `pnpm preview` |

Edit guides in `content/<category>/<subcategory>/<slug>.md`. The dev, build, typecheck and test commands generate ignored `.mdx` twins; do not edit those generated files.

Agent and content rules: `AGENTS.md` and the [area knowledge index](../../okf/index.md).

## License

MIT. Posts are general education, not investment advice.
