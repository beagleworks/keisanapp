/** 画面が開いてからタップを受け付けるまでの最短時間 */
export const TAP_GUARD_MIN_MS = 500;
/** 受付前に画面が押されたとき、最後に押されてから待つ時間 */
export const TAP_GUARD_QUIET_MS = 350;

/**
 * タップの受付を始める時刻を返す。
 * 十字キーや「けん」を連打していた指が、開いた直後のボタンを押してしまうのを防ぐため、
 * 連打が続いている間は受付開始を後ろにずらす。
 */
export function getTapReadyAt(openedAt: number, lastPressAt: number | null): number {
  const minReadyAt = openedAt + TAP_GUARD_MIN_MS;
  if (lastPressAt === null) return minReadyAt;
  return Math.max(minReadyAt, lastPressAt + TAP_GUARD_QUIET_MS);
}
