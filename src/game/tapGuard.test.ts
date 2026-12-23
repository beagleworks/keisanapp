import { describe, expect, it } from 'vitest';
import { TAP_GUARD_MIN_MS, TAP_GUARD_QUIET_MS, getTapReadyAt } from './tapGuard';

describe('getTapReadyAt', () => {
  it('waits only the minimum time when nothing is pressed', () => {
    expect(getTapReadyAt(1000, null)).toBe(1000 + TAP_GUARD_MIN_MS);
  });

  it('does not extend the wait for a press that settles within the minimum time', () => {
    expect(getTapReadyAt(1000, 1010)).toBe(1000 + TAP_GUARD_MIN_MS);
  });

  it('keeps waiting while the player is still mashing', () => {
    const lastPressAt = 1000 + TAP_GUARD_MIN_MS - 1;
    expect(getTapReadyAt(1000, lastPressAt)).toBe(lastPressAt + TAP_GUARD_QUIET_MS);
  });
});
