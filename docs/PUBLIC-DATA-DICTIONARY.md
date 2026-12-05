# Public-data dictionary

The public-data pulse is a build-time snapshot from the official World Bank Indicators API. It is displayed separately from the fictional Meridian CFO model and makes no real-time claim.

| Field | Source indicator | Unit | Missing-value rule |
| --- | --- | --- | --- |
| `gdpGrowth` | `NY.GDP.MKTP.KD.ZG` | Annual percent | Preserve `null` |
| `inflation` | `FP.CPI.TOTL.ZG` | Annual percent | Preserve `null` |
| `unemployment` | `SL.UEM.TOTL.ZS` | Percent of labor force, modeled ILO estimate | Preserve `null` |

The current records cover Azerbaijan, Poland and the United States for 2025. The API reported `lastupdated=2026-11-11` when the snapshot was retrieved on 2026-12-05. The source URL is recorded in `public-data.mjs`. Reproduce the source query with `node scripts/fetch-world-bank-snapshot.mjs`. Review indicator definitions, revisions, comparability and attribution before expanding the snapshot.

The snapshot is descriptive public information. It is not investment advice and is not silently mixed into the synthetic cash forecast.
