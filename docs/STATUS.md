# VoiceBooks AI project status

**Reviewed 2 December 2026.** This repository is the active Hishab Sathi implementation. The earlier VoiceBooks prototype is reference material, not a second active build. **Pre-production:** not ready for real merchant records. Voice-first entry is a direction, not a field-validated capability.

## Merged evidence

- Reviewed documentation at [`ee22d58`](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/ee22d58928978ef50a7ee5514a201bbe886db02f). The last recorded green **code** baseline in [SESSION.md](../SESSION.md) is [`91e3f55`](https://github.com/FahadIbrahim93/Hishabh-Sathi/commit/91e3f55f8d283e1e4e341a9167e837faafe7bb14), with [post-merge CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46291971581) and [dependency/auth checks](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46291971568). The later docs tip is not the tested SHA.
- [#42](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/42) merged and [#18](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/18) is closed; property tests are not fixes for every accounting edge case.
- [#71](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/71) improved aggregate stock-return/reversal checks; [#41](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/41) remains open for outstanding acceptance, including per-sale allocation. [#73](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/73) added strict standalone script tests to CI; that does not close the catalog work in [#49](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/49).
- The app has confirmed-transaction bookkeeping, stock and dues views, local IndexedDB persistence, and backup/restore code. This is not an installable offline shell, cross-device sync, or proof of real-device recovery.

## Not merged or not verified

| Work | Evidence as reviewed |
| --- | --- |
| Catalog serialization [#75](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/75) | Draft; [exact-head CI failed](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46948130207). Do not count it as delivered. |
| Dependency maintenance [#76](https://github.com/FahadIbrahim93/Hishabh-Sathi/pull/76) | Draft; [CI](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46948678339) and [dependency/auth verification](https://github.com/FahadIbrahim93/Hishabh-Sathi/actions/runs/46948678336) passed on its own head. This does not establish green results for #75 or main. |
| Credential rotation [#66](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/66) and financial correctness | Verify the rotation gate and reconcile remaining accounting issues ([roadmap](ROADMAP.md)); do not use real books. |
| Offline, Android, recovery, and voice | [#17](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/17), [#43](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/43), and [#44](https://github.com/FahadIbrahim93/Hishabh-Sathi/issues/44) still require evidence. No pilot, deployment, or voice benchmark is established. |

## Next

1. Review the separate dependency draft, then verify catalog work against a passing exact-head baseline.
2. Resolve outstanding accounting and credential gates before pilot data.
3. Prove the confirm-to-ledger workflow with synthetic records on a physical Android device, including backup restore and reconciliation; scope any subsequent merchant pilot separately.

Use [SESSION.md](../SESSION.md) for chronological engineering evidence, [VERIFIED-DELIVERY.md](VERIFIED-DELIVERY.md) for audit criteria, and [ROADMAP.md](ROADMAP.md) for sequencing.
