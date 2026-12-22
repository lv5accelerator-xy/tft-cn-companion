# TFT CN Companion (云顶中文助手：TFT CN Companion)

[简体中文](README.md) | **English**

[![CI](https://github.com/lv5accelerator-xy/tft-cn-companion/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/lv5accelerator-xy/tft-cn-companion/actions/workflows/ci.yml)

A Chinese-language second-screen companion for *Teamfight Tactics* (云顶之弈) on the NA server. It displays Chinese by default while keeping Riot NA's English names, and is aimed at players on the English client who want to look up champions, items, traits, augments, comps, positioning and game-plan information quickly.

**[▶ Use it online](https://tft-cn-companion-web.vercel.app)**

## Features

### OP.GG-style reference section

- Unified Chinese/English lookup for champions / items / traits / augments
- Font sizes optimized for the Windows desktop
- Item codex as cards + a details panel on the right
- Categories for standard completed items, emblems, artifacts and Tactician items
- Spatula (金铲铲) / Frying Pan (金锅锅) and Set 18 emblem crafting
- Item crafting paths and Riot's current descriptions

### Comp library

- Comp structures from multiple sources: Tuding Zhiyi (兔顶之弈) / Shenchao Buzuoren (神超不做人) / Lin Xiaobei Lindo (林小北Lindo) / TFT Academy
- TFT ONLY: rejects data from *Golden Spatula* (《金铲铲之战》)
- 4×7 reference positioning, frontline at the top and backline at the bottom
- Stage 2 / Stage 3 / Stage 4 game-plan summaries
- Comps imported by hand from cheat-sheet images can go into the local comp library

### Builder Pro

- Up to 10 champions
- Edit directly on the 4×7 board
- Drag champions onto the board, or pick a champion first and then click a hex
- Left-right mirroring
- Double-click a unit to remove it
- Up to 3 items per champion
- Main carry / main tank / secondary carry markers
- Live trait counts for the current comp, active tiers, and how many more are needed for the next tier
- `TFTC2:` share codes save champions, positioning, items and roles
- Compatible with old `TFTC1:` share codes
- Comp recommendations can be loaded straight into the Builder

### AI cheat-sheet image import

- JPG / PNG / WebP
- AI extracts the comp, tier, champions, main carry / main tank, items, augments, 4×7 positioning, game plan and team code
- Manual correction workbench
- One summary image can be parsed into several comps
- Image import → Builder carries over positioning, main carry / main tank and items
- Hard filter for *Golden Spatula* content

### 中文 / English

You can switch between Chinese (中文) and English in the top-right corner. Champions, items, board labels, item descriptions, the Builder, the top navigation and the core tool pages switch to your choice; underneath, both Chinese and English fields are kept, so search always works in both languages.

### Cloud sync

- Supabase Magic Link email sign-in, a separate `tft_workspaces` record per user, PostgreSQL Row Level Security.
- Syncs the Builder, image-imported comps and the language preference; supports smart sync, this device → cloud, cloud → this device, and automatic sync.
- On conflict, both versions are kept and you are asked to choose a direction; before overwriting, the 5 most recent recovery backups are kept on this device.

### Pages


```text
/            Overview
/comps       Current comp library
/champions   Champions
/items       Item codex / crafter
/traits      Traits
/augments    Augments
/builder     Builder Pro
/import      AI cheat-sheet image import
/account     Sign-in and cloud sync
/sources     Data source status
```


## Current version

**V1.0** · Set 18 · Enchanted Wilds · Patch 18.2
The comp library merges 14 Tuding guide comps and 15 comps from an OP.GG 18.2 leaderboard snapshot (collected on 2026-09-17, see the [snapshot notes](docs/OPGG_SNAPSHOT.md)).

> **Data may be out of date (checked 2026-12-22)**: comps and leaderboards date from September 2026. GitHub disabled the scheduled sync after 2026-11-21 because the repository had been inactive. The Riot data check in CI also fails, because Riot's current data now has fewer Set 18 champions than the check requires.

Tech stack: Next.js 16 + React 19 + TypeScript; Riot Data Dragon + CommunityDragon; OpenAI image analysis; Supabase Auth + Postgres.

## Running locally

Requires Node.js 24.

```bash
npm ci
npm run dev
```

Production build: `npm run verify:data && npm run verify:meta && npm run build && npm start`.

### Environment variables

```text
OPENAI_API_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

The two Upstash variables are for the server only: do not add the `NEXT_PUBLIC_` prefix, and do not commit real values; without them, image analysis stays unavailable. The database migration is in `supabase/migrations/001_workspace.sql`. For the sign-in requirement and limits of AI image analysis see [security and deployment configuration](docs/SECURITY_AND_DEPLOY.md).

## Repository layout

| Path | Contents |
| --- | --- |
| `app/` | Next.js pages and API routes |
| `lib/` | Business logic such as sync, the opening assistant, post-game review and calculators |
| `data/` | Champion, item, trait, augment, comp and leaderboard snapshot data |
| `public/` | Static images |
| `scripts/` | Data validation, release checks and OP.GG snapshot import |
| `supabase/` | Database migrations |
| `tests/` | Node behavior regression tests (mocking Supabase/Auth/Redis/OpenAI, so they use no quota) |
| `docs/` | V1.0 plan, status, checklist and data source notes |
| `.github/` | CI and comp data sync workflows |

## Development and testing

```bash
npm test                  # behavior regressions for sync conflicts, keeping imported data, AI access control and caching
npm run release:check     # tests + all data/UI/release checks + production build
```

## Releases

The `dev` branch only runs data validation and the Next.js production build through GitHub Actions and does not trigger a Vercel Preview. Features are merged into `main` after passing CI, and Vercel then runs a single Production Deployment, which avoids the Hobby plan's build-rate-limit.

## Documentation

- [V1.0 status](docs/V1.0-STATUS.md) · [V1.0 plan](docs/V1.0-PLAN.md) · [V1.0 checklist](docs/V1.0-CHECKLIST.md) · [V1.0 notes](docs/V1.0-NOTES.md)
- [Leaderboard sources](docs/ranking-sources.md) · [OP.GG 18.2 snapshot](docs/OPGG_SNAPSHOT.md) · [Release safety](docs/release-safety.md) · [Security and deployment configuration](docs/SECURITY_AND_DEPLOY.md)

## Riot usage boundaries and licensing

Live mode centers on static information that exists before a match, public guide summaries, comp plans the user chooses to save, and quick lookups. The AI image module is for guide images the user chooses to upload and for practice/review workflows; it does not scan opponents' boards automatically and does not perform game actions for the user.

TFT CN Companion is not endorsed by Riot Games and does not reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.

The repository does not currently include an open-source license. Being publicly visible does not mean the code may be freely copied, modified or redistributed; if you want to use it, please contact the repository owner for permission first.
