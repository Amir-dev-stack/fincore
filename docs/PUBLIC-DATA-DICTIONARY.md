# Public-data dictionary

The public-data pulse is a build-time snapshot from the official World Bank Indicators API joined to the official UN M49 baseline. It is displayed separately from the fictional Meridian CFO model and makes no real-time claim. The snapshot contains one record for each of the 248 UN M49 country/area entries; unavailable observations remain `null`.

| Field | Source indicator | Unit | Missing-value rule |
| --- | --- | --- | --- |
| `gdpGrowth` | `NY.GDP.MKTP.KD.ZG` | Annual percent | Preserve `null` |
| `inflation` | `FP.CPI.TOTL.ZG` | Annual percent | Preserve `null` |
| `unemployment` | `SL.UEM.TOTL.ZS` | Percent of labor force, modeled ILO estimate | Preserve `null` |

The current World Bank records cover the 248-entry UN M49 baseline for 2025. The API reported `lastupdated=2026-11-11` when the snapshot was retrieved on 2026-12-05. The source URL and directory mapping are recorded in `public-data.mjs` and `global-directory.mjs`. Reproduce the source queries with `node scripts/fetch-world-bank-snapshot.mjs` and `node scripts/fetch-un-m49-baseline.mjs`. Review indicator definitions, revisions, comparability and attribution before expanding the snapshot. The UI highlights Azerbaijan, Poland and the United States while the country explorer exposes every baseline entry.

The snapshot is descriptive public information. It is not investment advice and is not silently mixed into the synthetic cash forecast.
