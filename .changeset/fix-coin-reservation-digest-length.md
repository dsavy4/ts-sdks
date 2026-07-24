---
'@mysten/sui': patch
---

Fix `isCoinReservationDigest` reporting `true` for digests shorter than 32 bytes. The magic-byte check ran on `slice(12, 32)` without validating the digest length, so a digest under 12 bytes produced an empty slice and `every(...)` passed vacuously, misclassifying arbitrary short base58 strings as coin reservation digests. It now requires exactly 32 bytes.
