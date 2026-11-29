import assert from 'node:assert/strict';
import test from 'node:test';
import { getBuildMetadata } from './build-metadata';

test('uses the UTC calendar date for the build date', () => {
  // 23:30 UTC is already the next day in Asia/Shanghai; the footer must stay on the UTC day.
  const lateUtc = getBuildMetadata(new Date(Date.UTC(2026, 10, 29, 23, 30)));
  assert.equal(lateUtc.buildDateIso, '2026-11-29');
  assert.equal(lateUtc.buildDateLabel, '2026年11月29日');

  // 00:30 UTC is still the previous day in America/Los_Angeles.
  const earlyUtc = getBuildMetadata(new Date(Date.UTC(2027, 0, 1, 0, 30)));
  assert.equal(earlyUtc.buildDateIso, '2027-01-01');
  assert.equal(earlyUtc.buildYear, '2027');
});
