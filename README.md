# Bin There — Selected Backend & Test Code

**Software Engineering group project | HTW Berlin | Portfolio excerpt**

Bin There was developed as a university team project to support community litter-cleanup events and location-based waste reports. This repository contains **selected code excerpts from the original project**, not the complete application.

## What this selection demonstrates

- **TypeScript services:** creating and retrieving cleanup events and waste reports.
- **PostgreSQL/PostGIS data handling:** geographic coordinates are stored as PostGIS points (longitude, latitude; SRID 4326) through Kysely's SQL expression support.
- **Unit-test examples:** Vitest tests use mock database objects to check service calls and returned results.

## My role

I contributed to **parts of the backend and unit tests** in the team project. The code shown is an excerpt from the collaborative project; **not every included line was necessarily written by me**.

## Structure

- `src/services/` — selected backend service implementations
- `src/tests/` — corresponding unit-test examples
- `db/schema.ts` — TypeScript types for database tables

## Scope and limitations

This is a **source-code portfolio sample, not a runnable or deployed application**. The full frontend, API server, authentication flows, database connection, migrations and deployment configuration are deliberately omitted. The tests have **not been executed or verified** as part of this portfolio preparation. The code is not presented as production-ready or security-audited.

The full university team project remains in its original repository. Publication should reflect the agreement of all contributors. No real credentials or user datasets are included in this excerpt.
