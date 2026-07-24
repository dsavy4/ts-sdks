// Copyright (c) Mysten Labs, Inc.
// SPDX-License-Identifier: Apache-2.0

import { toBase58 } from '@mysten/bcs';
import { describe, expect, test } from 'vitest';

import {
	COIN_RESERVATION_MAGIC,
	isCoinReservationDigest,
} from '../../../src/utils/coin-reservation.js';

describe('isCoinReservationDigest', () => {
	test('accepts a 32-byte digest carrying the magic bytes', () => {
		const digest = new Uint8Array(32);
		digest.set(COIN_RESERVATION_MAGIC, 12);
		expect(isCoinReservationDigest(toBase58(digest))).toBe(true);
	});

	test('rejects a 32-byte digest without the magic bytes', () => {
		expect(isCoinReservationDigest(toBase58(new Uint8Array(32)))).toBe(false);
	});

	test('rejects digests that are not 32 bytes long', () => {
		// A shorter digest must not be misread as a reservation. Previously the
		// slice(12, 32).every(...) check passed vacuously for these inputs.
		expect(isCoinReservationDigest(toBase58(new Uint8Array(5)))).toBe(false);

		// 31 bytes whose tail is entirely magic: one byte short, must still be rejected.
		const almost = new Uint8Array(31);
		almost.set(COIN_RESERVATION_MAGIC.slice(0, 19), 12);
		expect(isCoinReservationDigest(toBase58(almost))).toBe(false);
	});
});
