# VoiceBooks AI project status

**Reviewed 4 December 2026.** This repository is the active Hishab Sathi implementation. The earlier VoiceBooks prototype and its fictional-data demo are reference material, not a deployment of this app. **Pre-production:** not ready for real merchant records. Voice-first entry is a direction, not a field-validated capability.

## Merged evidence

- The historical documentation checkpoint is [`ee22d58`](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/ee22d58928978ef50a7ee5514a201bbe886db02f). The last recorded green **code** baseline in [SESSION.md](../SESSION.md) is [`91e3f55`](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/91e3f55f8d283e1e4e341a9167e837faafe7bb14), with [post-merge CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46291971581) and [dependency/auth checks](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46291971568). The [documentation checkpoint CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46292292760) also passed historically; these are prior runs, not a fresh validation of today's dependency audit.
- [#42](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/42) merged and [#18](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/18) is closed; property tests are not fixes for every accounting edge case.
- [#71](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/71) improved aggregate stock-return/reversal checks; [#41](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/41) remains open for outstanding acceptance, including per-sale allocation. [#73](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/73) added strict standalone script tests to CI; that does not close the catalog work in [#49](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/49).
- The app has confirmed-transaction bookkeeping, stock and dues views, local IndexedDB persistence, and backup/restore code. This is not an installable offline shell, cross-device sync, or proof of real-device recovery.

## Not merged or not verified

| Work | Evidence as reviewed |
| --- | --- |
| Catalog serialization [#75](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/75) | Draft. Its local evidence reports 249 application tests (including six Chromium specs) and 119 script tests passing, but [hosted exact-head CI stopped at the dependency audit](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46948130207); later gates did not run. Do not count it as delivered. |
| Dependency maintenance [#76](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/76) | Merged into [`04b188b`](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/04b188b76ae0c50c8eab818a88caa7d7c06118e9); [CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46948678339) and [dependency/auth verification](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46948678336) passed on its own head. The reported local combined-tree result is not hosted CI for #75. Verify post-merge runs against their exact heads. |
| Documentation [#77](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/77) | Draft; [its prior hosted run stopped at the dependency audit](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46989026428) before later checks. This is a documentation-only change, not a release. |
| Credential rotation [#66](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/66) and financial correctness | Source fallback removal was merged in [#67](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/67), but owner verification of upstream rotation remains open. Reconcile outstanding accounting issues ([roadmap](ROADMAP.md)); do not use real books. |
| Offline, Android, recovery, and voice | [#17](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/17), [#43](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/43), and [#44](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/44) still require evidence. Hosted GitHub Actions are not verification of a deployed app. The active app has no verified deployment, physical Android recovery, merchant pilot, or field voice benchmark. |

## Next

1. The separate dependency fix has merged. Verify the merged `main` and refresh the catalog and documentation branches independently; verify each exact head with all required checks. Do not bypass the audit.
2. Resolve outstanding accounting and credential gates before pilot data.
3. Prove the confirm-to-ledger workflow with synthetic records on a physical Android device: reconcile cash, stock and dues; export; restore into a fresh browser profile; and repeat reconciliation. Treat any hosted preview or merchant pilot as separate, gated work ([#46](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/46), [#45](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/45)).

Use [SESSION.md](../SESSION.md) for chronological engineering evidence, [VERIFIED-DELIVERY.md](VERIFIED-DELIVERY.md) for audit criteria, and [ROADMAP.md](ROADMAP.md) for sequencing.
