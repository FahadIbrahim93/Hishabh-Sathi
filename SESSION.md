# Dependency audit checkpoint · 3 December 2026

On main `ee22d58928978ef50a7ee5514a201bbe886db02f`, the repository audit exited 1 with one critical finding in ESLint’s transitive dependency `cross-spawn@7.0.6`. The first patched 7.x release, `7.1.0`, fits ESLint’s existing range. Only that lockfile entry changed. [Advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m)

A clean install resolved `eslint@9.39.5 → cross-spawn@7.1.0`. The full audit at the existing low threshold found zero vulnerabilities. Typecheck and build passed. Lint passed with three existing warnings. All 119 script tests and all 243 application tests passed with zero skips, including five Chromium scenarios. The branch starts from main and excludes the separate catalog changes in draft #75.

In the locally built app, a synthetic product saved through the Bangla stock form survived refresh. A stale tab’s attempted addition was rejected. The local build skipped external database migration. Physical Android sign-off remains open. Fahad owns upstream credential rotation, log review and private integration verification under [#66](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/66).

---

# Catalog draft refresh · 5 December 2026 (Asia/Dhaka)

- Reconciled #75 with current main, preserving #76’s dependency checkpoint and the original catalog verification. No catalog code, test, or dependency changes in the refresh.
- The refreshed source passed all 249 strict application checks, including six Chromium browser scenarios and zero skips. The previous critical audit finding is historical. The current audit reports a distinct high-severity cross-spawn advisory ([GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f)) on the inherited dependency. Keep the draft unmerged and resolve that separately; do not bypass the audit gate.

---

# Catalog saves on draft PR #75 · 3 December 2026 (Asia/Dhaka)

- On [main `ee22d58928978ef50a7ee5514a201bbe886db02f`](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46292292760), the draft’s catalog test file reproduced two failures against unchanged store logic. Rapid same-tab writes and independent edits to one record both failed. The other ten cases passed.
- Draft [#75](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/75) at `74fdb3f5cbcc7b5883191b1c96efd318d4bc7138` passed hosted clean install. Its [CI job](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46942524136/job/143680876261) stopped at the critical [cross-spawn advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m). Later gates were skipped.
- A fresh local strict run hit the new Chromium scenario’s default five-second deadline (248 passed). Applied the adjacent browser scenarios’ 90-second timeout to that test. The strict rerun passed 249 with zero skips, including six Chromium scenarios for persistence, stale tabs, interrupted writes and recovery. Local script tests passed 119/119, typecheck and build passed, and lint reported three existing warnings. The build skipped external migration.
- Tested the locally built app in a fresh touch-enabled Chromium context with synthetic books. Through the Bangla stock form, added a product, saw the stale second tab’s product rejected, and verified only the committed product appeared after reload. Physical Android validation is still open under #43.
- Keep #49 open until the catalog change passes hosted CI and lands on an approved main. The dependency advisory was subsequently fixed on main by #76; the prior failed run is historical. Upstream credential rotation, log review and private integration verification remain with Fahad under #66.

---

# Engineering checkpoint · 3 December 2026 (Asia/Dhaka) — local catalog queue fix

- Started from `main@ee22d58`, read the previous checkpoint and scoped work to [#49](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/49). No finance-policy, auth, migration, hosting, or deployment changes.
- Two new regressions on the unchanged application store reproduced the stale-books error when saving rapid catalog changes in the same tab. Catalog changes now derive their candidate at the head of the existing queue, using only the last books successfully committed in that tab. IndexedDB compare-and-swap still rejects another tab's changes. A failed write never advances state, and a reset/restore never carries queued edits into replacement books.
- Local verification: strict app suite **249 passed, 0 failed/skipped, including 6 Chromium specs**; the added browser scenario verifies both updates survive reload and a stale second tab cannot overwrite them. Typecheck, lint (three existing warnings), 119 Node script tests, and the build passed. The build did not run external database migrations (no database URL).
- Dependency audit is not green: current `npm audit --audit-level=low` reports [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), a critical cross-spawn advisory. The lockfile is unchanged from main. Resolve in a separate dependency change without bypassing CI.
- Next for this issue: review the patch, run required hosted PR CI, then verify the merged main commit. No remote write, merge, deployment, physical Android test, real merchant data, or launch sign-off was performed.

---

# Engineering checkpoint · 29 November 2026 — stock integrity and strict script tests

## Starting state and execution
- Started from `main@1d45890`, read the engineering session, delivery board, active PRs, and source. Chose two independent, regression-backed scopes: issue #41 effective sold returns and issue #49 standalone script CI coverage. No owner-level accounting decisions, deployment, merchant-data handling or historical-book rewrites.
- Required exact-head CI, fail-first evidence, narrow diffs, squash merge, and **post-merge main CI** for both tasks. Did not bypass a failed gate or merge an intentionally red/draft PR.

## Verified completed
1. **Stock return/reversal integrity (#41 partial).** Added four new tests on top of four earlier tests, including consignment, stale returns, version-1 backup parsing and a 65-case quantity/return matrix. Intentionally red [test-only PR #72](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/72): [main-baseline CI run 46291162590](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46291162590) failed seven new regressions and was closed **unmerged**. [PR #71](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/71) corrected engine behavior on exact two-file diff (`engine.ts`, `effective-returns.test.ts`). [PR CI 46291191318](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46291191318) succeeded: **243 passed, 0 failed/skipped; 5 Chromium browser specs**, lint/typecheck/audit/build green. Squash merged as [`e4a745f`](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/e4a745f4e2538885f0d72abf650a8e0f3f3781c0). [Post-merge main CI 46291411990](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46291411990) **success**.
2. **Standalone Node script gate (#49 partial).** Seven tracked `scripts/*.test.mjs` files were outside Vitest; introduced `npm run test:scripts` and made it a required early CI step. First [CI run 46291608093](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46291608093) exposed five previously hidden test failures (114 passed, five failed), from assumptions about untracked `.grok/app-env.json` and an accidental import removal. Corrected tests with explicit temporary auth fixtures, restored import and replaced the sole nontracked Grok skill-content assertion with portable hand-over contract checks. Final [PR #73](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/73) [CI 46291738221](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46291738221) **success**: **119/119 Node tests, 243/243 application tests, 0 skipped, 5 Chromium browser specs**, typecheck/lint/audit/build green. [Auth/dependency check 46291738224](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46291738224) **success**. Squash merged as [`91e3f55`](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/91e3f55f8d283e1e4e341a9167e837faafe7bb14), verified both [post-merge main CI 46291971581](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46291971581) and [auth/dependency 46291971568](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46291971568) **success**.

## Current verified source and handoff
- Verified code baseline before this docs checkpoint: `main@91e3f55f8d283e1e4e341a9167e837faafe7bb14`; **both latest main workflows green**. Old `main@0034b47` metrics in earlier session history remain historical, not current.
- **Keep #41 open:** current returns apply against *aggregate shop/product* sold quantity, not a linked original invoice; physical Android parallel-tab/restore validation (#43), legacy inconsistent backup recovery (#54) and per-sale allocation decision remain open. No false statement that all #41 acceptance criteria are met.
- **Keep #49 open:** catalog mutation queue can reject rapid same-device operations with a stale-books message; script-test CI portion is done.
- **P0 finance open:** #35 cash funding/negative cash, #36 credit after reversing collected sales, #37 purchase reversal/average cost, #38 original debt aging, #39 paisa parsing and rounding owner decision; #52 uncorrectable opening stock. Keep each behavior in its own regression-first PR.
- **Owner security #66 OPEN:** source secret fallback was removed previously, but upstream broker secret revocation/rotation, log review and private auth probe remain unverified and must not be claimed resolved.
- **Not release-ready:** installable offline shell (#17), Android physical backup/restore (#43), Bangla voice benchmark (#44), consented merchant/five-shop pilot (#45), sync/OTP (#21) and release gate (#46) are still pending. Dependency PRs #2/#3/#5/#6/#57 and draft #48/#56 remain blocked at last review.
- **Next engineering task:** isolate #49 catalog-write serialization to avoid false same-device stale warnings *without defeating IndexedDB compare-and-swap safeguards*; add controlled-failure and dual-tab tests. Independently plan #37 cost reversal after confirming owner accounting policy. Verify the next main baseline first.

---

# Engineering session · 28 November 2026 — verified reporting, auth and ledger fixes

## Starting state and discipline
- Started from `main@53a92de` with [green CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/45977107390), read `SESSION.md` and the active board, then handled separate, regression-backed tasks without deployment, historical journal edits, dependency upgrades or owner-only policy decisions.
- Each behavior change lived in its own branch and PR. Isolated test-only baseline PRs were closed without merging. The reported post-merge verification uses **main branch CI**, not just a PR check.

## Completed and independently verified

1. **Financial reports, issue #49 (partial).** [PR #64](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/64) merged as [`17fe759`](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/17fe7595524661f0c04fbc94cdfc45c6ae3b2607). Expenses (including party-less payment expense lines) and COGS now net debit minus credit, and reversed collections/sales subtract from received amounts. [Failing baseline](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46069600747): 4/5 new tests failed. [Corrected PR](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46069534357): 224 passed, 0 failed/skipped, 5 browser specs; audit/typecheck/lint/build green. [Post-merge main CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46069862377): **success**. #49 **stays open** for unrelated catalog/script/security references.
2. **Source-embedded OAuth credential, issue #66 (partial).** [PR #67](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/67) merged as [`ccbbec9`](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/ccbbec9e38a931834943ff42e4938f26aa3f4675). Deleted unsafe preview credential/fallback; broker federation now requires explicit server credentials. Six new fail-closed/source tests. [PR CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46070105870): 230 passed, 0 skipped, 5 browser specs; [PR auth verification](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46070105886): success. [Main CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46070347132) and [main auth check](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46070347133): both **success**. **Critical owner follow-up:** published credential must still be revoked/rotated in the upstream broker and logs reviewed. This is not proven by the source patch. Do not expose values.
3. **Label-independent ledger validation, issue #53.** [PR #69](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/69) merged as [`0034b47`](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/0034b4773daf146e95d03c1945bcf169c21489d1). Payable debits now validate against their journal party regardless of mutable Bangla label or outer metadata; explain/preview follow journal meaning. Old entries remain readable without migration. [Baseline CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46070524991): 4/5 new tests failed; [fixed PR CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46070583823): 235 passed, 0 failed/skipped, 5 browser specs. [Main CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46070812036) **success**. #53 was closed with evidence.

## Current verified main and handoff
- Verified main at start of this documentation change: [`0034b47`](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/0034b4773daf146e95d03c1945bcf169c21489d1), [strict CI success](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46070812036). No real Android-device acceptance, merchant field pilot, production auth, offline PWA, server sync or launch sign-off.
- [Delivery board #58](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/58) updated and #53 closed. Owner security issue #66 remains **OPEN** until upstream rotation evidence exists.
- High-priority next engineering: choose explicit money precision/rounding rule (#39) with owner; isolate safe sale/reversal/return safeguards (#41), inventory costing (#37) and report/catalog remnants (#49) from old mixed draft #48; resolve cash funding (#35), customer credit (#36), aging (#38), stock corrections (#52), and health/recovery semantics (#54) only with approved business examples.
- Dependency PRs #2/#3/#5/#6/#57 still failed their lockfile/peer checks at last review; draft #56 broke the strict test floor. Do not merge them without repair and renewed verification.
- Real Android backup/restore (#43), installable offline shell (#17), consented distributor/five-shop pilot (#45), Bangla voice benchmark (#44), tenant-safe sync (#21) and release gate (#46) remain future, unverified work.

**Next active issue:** after the security owner follows up on #66, a small failing-test-first PR for stock return/reversal integrity #41 can be prepared while awaiting the founder's cash/credit/rounding policies. Keep financial policy changes isolated, preserve existing journals and require post-merge main CI.

---

# PR review and safe merge checkpoint · 27 November 2026

## Starting baseline
- Main at `10e442345160ce31816c367c75857af03c87a508` had [passing CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/45945098220).
- Read this `SESSION.md`, inspected eight open PRs (#57, #56, #55, #48, #6, #5, #3, #2), diffs/changed files and hosted status; did not bypass branch protection or publish/deploy.
- Five non-draft dependency PRs failed hosted CI on their current heads: #2, #3, #6, #57 had `npm ci` lockfile EUSAGE (missing `lru-cache@11.5.3`); #5 hit ESLint 9 vs `@eslint/js` 10 peer resolution ERESOLVE. [Issue #16](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/16) now records evidence and repair criteria.
- Draft #56 deletes unused template code but fails the strict test-count gate; draft #48 contains high-risk mixed ledger/aging/cash/auth/CI changes and cannot merge against current main. Both remain **open** with review notes.

## Safe fix merged
- Draft [#55](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/55) had a narrow archived-shop dues fix and three regression tests, but was 19 commits behind. Reapplied **only** these changes on fresh main as [PR #62](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/62); original #55 subsequently closed as superseded (unmerged).
- Exact change: remove `if (party.archived) continue;` in `duesAging` while retaining `receivable <= 0` exclusion. Three tests cover archived positive due, all-shop positive totals, archived zero due exclusion.
- [PR #62 hosted CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/45976261048) **success**, clean/mergeable against original main. Squash merged as [`541c593`](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/541c59349f11d76ab2790eb196d0d139d2a5ca79).
- [Post-merge main CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/45976552511) **success**; retrieved updated `engine.ts` from main and verified the archived-party exclusion is absent.
- [Issue #38](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/38) updated with partial-fix evidence and **kept open**. Its partial-payment debt-age and allocation policy are still unresolved.

## Outstanding PR decisions and next session order
1. Restore safe lockfile consistency and peer compatibility for #2/#3/#6/#57 and handle #5 as a coordinated ESLint major migration, not standalone. Do not merge red checks; require `npm ci`, audit, strict non-skipping tests, build and UI checks.
2. Keep #48 draft until financial corrections are split into reviewed, failing-test-first changes with owner-approved rules. Never mix secrets or environment config into broad ledger PRs.
3. Keep #56 draft pending test-gate resolution and re-verification on current main. Do not silently lower the test floor.
4. Resume priority financial correctness and actual Android QA per issues #35–#39, #41, #43, #49, #52–#54. No production readiness, merchant data, SMS, cloud sync or deployment claim has been established.

**No other open PR met the safe-merge bar in this review.** This record documents real GitHub evidence, not an independent full production audit.

---

# Bangla amount draft checks · 27 November 2026

Follow-up to #50 and PR #51 at `4122254`. Keep the decimal point through normalization and ask for manual entry before making a draft when a decimal amount appears outside a matched name. Read spaced hundreds such as তিন শো as 300. Monetary posting precision remains a decision in #39.

Seven regression cases failed before the fix. All 202 tests passed afterwards, including four Chromium specs with zero skips. Typecheck, lint, build and changed-file format checks passed. Lint reported three existing warnings.

Review this follow-up with #51 and verify the combined head before merging to main. #60 passed hosted CI for the separate reset fix.

# Ledger verification · 21 November 2026

#20 passed the [post-merge CI gate](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44834750585). Issue #18 adds generated ledger, dues, consignment, rounding and Bangla parser checks. Historical money and reporting defects are tracked in #35–#39 and #41. Use actual hosted results for release decisions.

# Ledger property tests checkpoint - 20 November 2026

Issue #18. Branch `feat/ledger-property-tests`, stacked on `fix/ci-gate` (`9ed0c49`) so the new dev dependency sits under the audit gate recorded below.

## What changed

- `fast-check` 4.10.3 as a dev dependency. It has no transitive dependencies, so the audited tree stays at zero advisories.
- `src/lib/hishab/ledger.property.test.ts`, five properties:
  1. **Random walk.** A generated catalog (cost, price, pack size, opening cash and stock) plus a generated script of up to 14 operations. After *every* accepted posting: lines are integer paisa with one side per line and debits equal credits; every account and party balance moved by exactly its lines; stock moved by exactly the entry's moves and no product/location went negative; the trial balance holds in the app's normal-sign terms; history is append-only with unique ids; `audit()` is ok; replaying the entry is a no-op.
  2. **Reversal exactness.** Correcting an entry returns every account, party and product/location balance to the values immediately before that entry, and the original stays on the record.
  3. **Mirror and single correction.** The reversal swaps every debit and credit, negates every stock move, links the original, and refuses a second correction.
  4. **Refusal atomicity.** Fourteen invalid operations (over-sell, zero price, over-collection, payment above cash, over-consign, over-return, over-paid purchase, zero amounts, reversal of the opening balance, unknown mirror target) throw and leave the books unchanged.
  5. **Coverage guard.** A fixed script must exercise all eight operation kinds and both return modes, so a generator change cannot quietly stop testing a path.
- Requests that the engine re-validates and refuses in `apply` (stock gone, already corrected) count as atomic rejections, not failures: generators build feasible operations and the ledger keeps the final say.

## Findings (documented, not encoded — behaviour changes need Fahad)

1. `buildExpense` never checks available cash, while `buildPayment` refuses to spend more than the drawer holds. An expense can drive `cash` below zero.
2. A sold return refunds `value - min(due, value)` without checking cash, so a refund can take the drawer below zero when the customer had no due.
3. `apply` re-validates stock on a reversal but not cash or receivable. Reversing a sale whose due was already collected leaves that customer in credit (negative receivable). That may be a real customer credit, but the collection path refuses to produce the same state, so the two paths disagree.
4. `buildReversal` mirrors lines and stock but not `costUpdate`/`priceUpdate`, so reversing a purchase leaves the weighted-average cost at the post-purchase value.

The generators stay off paths 1 and 2, so the suite asserts guarantees instead of recording defects; nothing here locks the current behaviour in.

## Verification

- `npm run test:ci`: **122/122 tests in 15 files, 0 skipped, 3 browser specs executing**, gate line `test gate: ok - 122 passed, 0 failed, 0 skipped, 3 browser specs across 15 files (floor 110)`.
- `npm ci` from the updated lockfile 0 - `typecheck` 0 - `lint` 0 with the same 3 pre-existing warnings - `build` 0 - `npm run audit` 0.

## Still outstanding

- Issue #18's acceptance criteria could not be read: `gh` is unauthenticated and the unauthenticated GitHub API was rate-limited. Scope comes from `CONTRIBUTING.md` ("ledger changes require property tests") and the roadmap entry.
- The properties cover the engine. The device store and the UI keep their existing example-based and browser coverage.

# Hosted CI gate · 21 November 2026

#15 merged via #34. Main passed [dependency and PostgreSQL verification](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44834416515) and [CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44834416531) on 55feee0. Issue #20 now enforces the lockfile, dependency audit and all four browser scenarios. The audit script lives in the same change as its workflow invocation.

# Demo reset protection · 27 November 2026

Issue #49, reset scope. An existing shop must select a readable, valid backup matching the current books before replacing them with demo data. The existing IndexedDB transaction rejects a stale tab. A new device can still start with demo data from onboarding.

Local checks passed on the fix based on `da0b35d`. The strict suite ran 122 tests including five Chromium specs with zero skips. The reset spec downloaded a backup, tested cancellation and an aborted write, retried after reload and restored the exact original books. Typecheck, lint and build passed. Lint reported three existing warnings.

The #42 ledger test branch also passed locally, with 128 tests. Its application and test changes combined with this fix passed 132 tests, including five Chromium specs. Settle #35 before combining the financial behavior changes in #48. The remaining reporting defects stay tracked in #49.

# Dependency verification · 21 November 2026

Catalog issue #32 and PR #33 merged. [Post-merge main CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44833849170) passed for 863149d. Current issue #15 requires a new hosted audit and an isolated PostgreSQL auth schema check. Verify merge CI before proceeding to #20.

# Dependency audit checkpoint - 20 November 2026

Issue #15. `npm audit` on the lockfile before this branch: **15 advisories - 3 critical, 1 high, 9 moderate, 2 low**. After: **0 - `found 0 vulnerabilities`, exit 0**. Base commit `5445b6a` (stacked on the catalog durability draft), branch `fix/dependency-audit`.

## Critical and high advisories, and how each was closed

| Advisory | Package | Runtime or dev | Patched | Semver-compatible | Resolution |
| --- | --- | --- | --- | --- | --- |
| GHSA-965c-763c-88jm (critical, 9.1) OAuth state usable as magic link | `better-auth` | runtime, direct | 1.7.7+ | yes, minor within 1.x once the `~1.6.30` range is opened | upgraded to 1.7.27 |
| GHSA-r4xp-prcw-77qf (high, 7.4) OAuth Proxy sign-in as another user | `better-auth` | runtime, direct | 1.7.7+ | yes | upgraded to 1.7.27 |
| GHSA-q84f-53jg-9ppm (high, 8.1) device approval hides client/permissions | `better-auth` | runtime, direct | 1.7.0-rc.3+ | yes | upgraded to 1.7.27 |
| GHSA-5gmw-xhrv-c9v3 and GHSA-85c8-ppgw-ccpr (critical) tinypool prototype pollution to RCE | `tinypool` | dev, transitive through `vitest` | 2.1.2+ | no, `vitest` 3.2.7 pins tinypool 1.x | upgraded `vitest` 3.2.7 to 5.1.1, which ships tinypool 2.2.0 |
| GHSA-mrhx-c7xc-m3w5 (high, 7.5) zod memory exhaustion | `zod` | runtime, direct | 4.6.6+ | yes, already inside `^4.4.0` | floor raised to `^4.6.7`, resolved 4.6.7 |

Moderates and lows closed the same way: `@typescript-eslint/*` and `typescript-eslint` (dev, via `minimatch`) by upgrading to 8.73.0; `@vitest/mocker` path traversal (dev) and the two `@better-auth/*` adapter lows by the `vitest` and `better-auth` upgrades; `seroval` (runtime, transitive through `@tanstack/*`) updated 1.6.9 to 1.8.2 inside its existing `^1.6.7` range. No override was used for any advisory, and none is left reachable.

## API adaptation for better-auth 1.7

1.7 removed `genericOAuthClient` and the plugin endpoint `signInWithOAuth2`; generic OAuth providers are now registered as core social providers. `src/lib/auth/client.ts` calls `authClient.signIn.social({ provider })`, and `src/lib/auth/popup.server.ts` calls `auth.api.signInSocial({ body: { provider } })`. The server-side `genericOAuth({ config })` registration typechecked unchanged. No test was modified.

## Verification after the upgrades

`npm ci` 0 - `typecheck` 0 - `lint` 0 (the same 3 pre-existing `react-refresh` warnings, 0 errors) - `npm test` **110/110 in 13 files**, including the three IndexedDB browser specs executing against a real Chromium (9.6s) - `npm run build` 0 - `npm audit` 0, exit 0.

## Still outstanding

- `gh` is unauthenticated in this runner, so issue #15 has to be closed by a maintainer once this draft branch is reviewed; nothing was merged or deployed.
- Better Auth 1.7 may expect a newer auth schema than `migrations/auth/0001_auth.sql`. Sign-in is off in the shipped config and `DATABASE_URL` is unset locally, so no check here exercises it: regenerate that schema with the Better Auth CLI before enabling sign-in in a deployed environment.
- CI still installs with `npm install` instead of `npm ci` (#20) and relies on the runner image for Chrome and fonts; the browser specs skip silently if either is missing.

# Delivery integration · 21 November 2026

Work from Hishabh-Sathi. The earlier main checkpoint at 77c1218 passed [all 106 tests, typecheck, lint and build](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44747694855). The legacy VB-001 audit and VB-002 research remain inputs, VB-003 through VB-008 map to the active UI, ledger, offline and sync work, VB-009 is the field pilot and VB-010 is private-repo governance. Keep the long-term stack, hosting and licence decisions on #19.

Current work: #32 / #33. Hold catalog publication and success feedback until IndexedDB commits. Retain failed form input and verify stale-tab mode changes after a collection. Verify PR and merged-main CI separately. Follow with #15, #20, #18 and #16 in order.

# Integration checkpoint - 20 November 2026

**Post-merge verification of `main` after PR #29 and PR #31: COMPLETED.**

- Verified commit `77c12186e0fe4a9ab5bd637929871dc2e970231b` (the recorded `77c12186`), checked out in the worktree. Merge commits confirmed locally: PR #29 `32902a00e96f8159029a70bb9e30e8ac35e8b6f2`, PR #31 `c9c940de5e0dbab0dbd9411609aac6716cd366ed`.
- Commands taken from `package.json`, Node 26.13.0 / npm 11.20.0, fresh `npm ci` from the committed lockfile (exit 0):
  - `npm run typecheck` - exit 0.
  - `npm run lint` - exit 0, 3 pre-existing `react-refresh` warnings, 0 errors.
  - `npm test` - exit 0, 12 files, 106 tests, 0 skipped.
  - `npm run build` - exit 0; `db:migrate` skipped because `DATABASE_URL` is unset, so no database was touched.
- The three IndexedDB browser specs in `receipt.browser.test.ts` really ran against a real Chromium, not skipped. Bringing Chromium up on this runner needed two environment fixes that are runner gaps, not product defects: 117 Ubuntu library packages extracted privately under `/tmp` (no root, `sudo` blocked) and Bengali fonts (Lohit Bengali, Noto) with `FONTCONFIG_FILE`. Without fonts the Bangla text boxes had zero height and Playwright reported the failure message as hidden; the assertions were sound.
- Both PR claims hold on merged `main`: invalid backups never write, valid backups restore, one reversal per original, failed money writes never show a receipt, stale tabs are rejected for money, restore and reversal flows, books stay balanced and stock consistent.
- Two gaps found and fixed on the branch below: catalog/settings writes still claimed success on a failed write and bypassed the compare-and-swap.

**Next task:** manual device QA of backup/restore and reversal on a real phone browser, then `npm audit` triage (#15) and the ledger property tests required by CONTRIBUTING (#18). No production-readiness sign-off yet.

---

# Hishab Sathi engineering session

**20 November 2026 · Dhaka**

## Catalog write durability · 20 November 2026

**Finding.** Confirmation, reversal and restore waited for an IndexedDB commit, but catalog and settings writes did not. `persistDbBooks` returned `false` instead of rejecting and `persistSafe` swallowed it, so adding or editing a shop, a product, or switching the book mode showed the "saved on this phone" state before anything reached the device. Those same writes skipped the compare-and-swap, so a stale tab could replace newer books. `createBusiness` also finished onboarding before the first shop record was durable.

**Change.** Catalog and settings writes now use the same single-transaction compare-and-swap as money entries, compared against the last snapshot this tab knows is committed. A failed write reaches the caller, which shows the "not saved on this phone" state and a Bangla message. An absent device record matches an expected empty shop, so first-run onboarding still works. Onboarding now stays on the setup screen with the error when the first write fails.

**Verification.** Four new regressions in `catalog-durability.test.ts` (failed catalog write, working catalog write, stale-tab refusal, failed first shop write) failed on the pre-fix code and pass now. On the branch: `typecheck` exit 0, `lint` exit 0 with the same 3 warnings, `npm test` 110 tests in 13 files with the browser specs executing, `npm run build` exit 0. Browser-level coverage of these four paths was not added; the store contract is covered with a faked IndexedDB. No real-device pass yet.

**Next task awaiting confirmation.** Review this draft PR before merging, then the manual device QA above.


## Duplicate reversal fix · 20 November 2026

**Current task completed in draft.** [PR #31](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/31) addresses [issue #30](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/30). It builds on the backup restore changes in [PR #29](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/29). Both await review and merge.

**Finding.** Collecting ৳600 reduced Rahim’s dues from ৳8,000 to ৳7,400. The old engine accepted two reversals with different IDs for that collection, raising dues first to ৳8,000 and then to ৳8,600.

**Change.** The ledger now allows one linked correction per original. Repeated taps share the pending save. The form keeps the reason on failure and reports success after IndexedDB commits. Reopening a corrected entry displays its status. Manual restore detects duplicate reversals. Existing device history remains readable and any historical duplicate needs owner reconciliation.

**Verification.** Both new ledger and backup regression tests failed on the baseline. The implementation passed typecheck, lint, all 106 tests and the production build. Lint reported three existing warnings. Chrome aborted a reversal write, retried with the original reason, and rejected a second tab holding older books. Both tabs reloaded one linked correction and ৳8,000 due. A separate engine check reversed two distinct ৳600 payments once each. [Failing regression tests](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44745181224) · [Passing implementation](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44745505865)

**Next task awaiting confirmation.** Review the backup restore PR first, then the reversal PR against the updated base. Verify required checks and review findings before merging either financial change.

## Manual backup restore · 20 November 2026

**Current task** — The backup restore fix and its tests are in [draft PR #29](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/29), addressing [issue #28](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/28). The PR awaits review and merge.

**Completed.** Manual restore checks the v1 format, catalog and ledger records, references, per-entry journal balance and stock audit before writing. It rejects malformed files with a Bangla error. A valid restore uses one IndexedDB transaction to check the current device books and replace them. Success is shown only after commit. A storage failure leaves the original ledger available, and a stale tab must reopen the current books before restoring.

**Verified.** On the old implementation, 12 regression cases failed. The fixed implementation passed 102 tests, typecheck, lint and build. Lint reported three existing warnings. Chrome rejected a one-paisa discrepancy. After both that rejection and an aborted restore transaction, the full exported ledger still matched the original after reload (one ৳600 collection and ৳7,400 due). A valid earlier export restored the exact earlier ledger with ৳8,000 due. Stock-only transactions, archived parties and v1 data without optional fields also passed. [Failing baseline](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44742003162) · [Passing implementation](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44742487364)

**Next proposed task, awaiting confirmation.** Prevent a second reversal of the same original payment. Verify that retrying a reversal preserves one linked correction and adjusts dues only once after reload.

## Merge review · 20 November 2026

**Completed.** Reviewed and merged [#24](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/24) at [6d44c5e](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/6d44c5e08b6302cd0c862fee950e85497ec020c4), then [#26](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/26) at [d11f5ed](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/d11f5ed5924fd319a9f7eac12215614b10775d02). The branches had no unresolved review threads. The final merged file tree matched the reviewed startup PR. GitHub closed issues #23 and #25.

**Verification.** Typecheck, lint, tests and build passed on both merge commits. The integrated suite passed 85 tests, including the Chrome retry and reload checks. [Receipt merge CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44741139665) · [Startup merge CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44741219243)

**Follow-up selected for the next session.** Validate manual backup restore before it can replace existing books. Reject malformed or unbalanced entries, preserve the current ledger through reload, and verify that valid backups still restore.

## Startup recovery · 20 November 2026

**Review status** — Merged in [PR #26](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/26) after the receipt fix.

**Completed.** Startup now distinguishes a missing record from a failed read. If IndexedDB cannot read the books, the app shows “হিসাব খোলা যায়নি” and a retry button, keeps onboarding closed, and issues zero ledger writes. A successful read of existing books also issues zero writes. A genuinely new device still reaches onboarding. Concurrent startup calls share one read. Migration retains the legacy copy until the IndexedDB transaction commits.

**Verification.** The original code issued one ledger write after a failed read. Three regression cases failed against that baseline. The fixed implementation passed 85 tests, typecheck, lint and build. Lint reported three existing warnings. Chrome aborted a real IndexedDB read after a ৳600 collection, retried through the Bangla screen and recovered exactly one collection and ৳7,400 in dues. [Failing baseline](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44737663909) · [Passing implementation](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44737878033)

**Next proposed task, pending confirmation.** Validate manual backup restore before replacing the current books. A malformed or unbalanced backup should show a Bangla error and leave the original books intact after reload. A valid backup should restore its entries and balances.

## Receipt durability · 20 November 2026

**Review status** — Merged in [PR #24](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/24), closing [issue #23](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/23).

**Completed.** The shared entry confirmation flow now waits for the IndexedDB transaction to commit before changing the balance, clearing the draft or showing a receipt. A failed write leaves the shop and amount available for retry and displays a Bangla error. Repeated taps on the same pending entry share one save. A confirmation based on older books is rejected if the device copy has changed.

**Verification.** The original code displayed a receipt while a write was pending. All three new store tests failed against that baseline, while the previous 75 tests passed. After the fix, the suite passed all 79 tests, including a Chrome check of the Bangla confirmation form with real IndexedDB. That check aborted a write, retried, reloaded the page and found exactly one ৳600 collection. Rahim's dues went from ৳8,000 to ৳7,400. Typecheck, lint and build passed. Lint reported three existing warnings. [Failing baseline](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44642403246) · [Passing implementation](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/44643084484)

**Follow-up selected for the next session.** Protect startup recovery. If reading existing books fails, show a recoverable error and issue zero writes. Retry should load the original entries and balances. A genuinely empty database should still allow onboarding.

## Initial assessment · 20 November 2026

**Reviewed baseline** — [Hishabh-Sathi, main at 858efa2](https://github.com/FahadIbrahim93/Hishabh-Sathi/tree/858efa2feca63f8bb3e86ec6ae5db71901b37b01). Both repositories identify this as the active build. The earlier VoiceBooks AI prototype is outside the score. Findings come from reading source and tests. The 18 November status report records 75 passing tests, typecheck, lint and build. Those checks were not rerun in this session.

## Current quality — 5/10

Judged as software a distributor could trust with the only copy of a day's books. The core can distinguish a delivery from a sale and calculate what a shop owes. The rating stops at five because the app can tell the owner a payment was saved before it reaches durable storage. A correct balance on screen is insufficient if it disappears on reload.

## Top three strengths

1. **The accounting matches the business.** Consignment moves stock to a shop without creating revenue or a receivable. Collecting an old due reduces the balance without counting a second sale. Both cases have explicit tests. [Ledger tests](https://github.com/FahadIbrahim93/Hishabh-Sathi/blob/858efa2/src/lib/hishab/engine.test.ts)
2. **The Bangla entry flow gives the owner control.** Spoken input becomes a draft for review. The parser and tests distinguish “রেখে এসেছি” from “বিক্রি করেছি”, a difference that changes both stock and dues. [Parser](https://github.com/FahadIbrahim93/Hishabh-Sathi/blob/858efa2/src/lib/hishab/parser.ts)
3. **Corrections leave a trail.** The engine constructs a linked reversing entry that swaps debits and credits and undoes the stock movements. The original remains available when a shop disputes a balance. [Reversal builder](https://github.com/FahadIbrahim93/Hishabh-Sathi/blob/858efa2/src/lib/hishab/engine.ts#L292)

## Top three critical weaknesses

1. **A failed payment save can look successful.** The store opens the receipt and shows “হিসাব সেভ হয়েছে” before IndexedDB commits. The database helper resolves to false on failure, while the caller handles only a rejected promise. A collection can disappear after reload even though the owner saw a receipt. [Receipt path](https://github.com/FahadIbrahim93/Hishabh-Sathi/blob/858efa2/src/lib/hishab/store.ts#L224) · [Write helper](https://github.com/FahadIbrahim93/Hishabh-Sathi/blob/858efa2/src/lib/hishab/store.ts#L61)
2. **Recovery can overwrite good books.** Startup treats a failed database read as an empty result and writes the fallback back to the same key. If the next write succeeds, it can replace an existing ledger. Manual restore also accepts a backup after checking its outer shape, without validating individual entries or reconciling balances. Device-local storage makes these failures especially costly. [Read path](https://github.com/FahadIbrahim93/Hishabh-Sathi/blob/858efa2/src/lib/hishab/store.ts#L49) · [Restore path](https://github.com/FahadIbrahim93/Hishabh-Sathi/blob/858efa2/src/lib/hishab/store.ts#L368)
3. **The same payment can be reversed twice at the store layer.** Each reversal receives a fresh ID. The store checks the original entry's type, but does not check for an existing reversal of that original. The engine accepts distinct reversal IDs. If invoked twice for a ৳600 collection, the second reversal can add another ৳600 to dues while debits and credits still balance. This is a source-level finding. Reachability through normal screen navigation was not tested. [Store action](https://github.com/FahadIbrahim93/Hishabh-Sathi/blob/858efa2/src/lib/hishab/store.ts#L344) · [Engine checks](https://github.com/FahadIbrahim93/Hishabh-Sathi/blob/858efa2/src/lib/hishab/engine.ts#L222)

## What the product should ultimately do

Let a Bangladeshi distributor speak or tap what happened in Bangla, confirm it once, and keep a recoverable record of cash, stock held at each shop and outstanding dues, even through a network outage.

## Initial review tasks

| Task | Outcome |
| --- | --- |
| Identify the active implementation and its last recorded verification. | Reviewed main at 858efa2 and separated the 18 November test record from today's source inspection. |
| Trace one collection through confirmation, storage, recovery and reversal. | Ranked the three failure paths above by their impact on the owner's books. |
| Define the first fix narrowly enough to verify. | Start with receipt durability. On a failed write, keep the collection available for retry and show a Bangla failure message. Show a saved receipt only after a successful commit. After retry and reload, exactly one collection must remain. |

**Initial review boundary** — Documentation and source review only. The acceptance case above is specified for the next implementation session. No application code changed.
