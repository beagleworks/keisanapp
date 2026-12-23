import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { getTapReadyAt } from './tapGuard';

/**
 * プレイ中に突然開く画面で、連打の続きがボタンに当たるのを防ぐ。
 * `openKey` が変わるたびに待ち直し、`null` の間は何もしない。
 */
export function useTapGuard(openKey: object | null) {
  const [ready, setReady] = useState(false);
  const readyRef = useRef(false);
  const readyAtRef = useRef(0);
  const pressedTargetRef = useRef<Node | null>(null);

  useEffect(() => {
    readyRef.current = false;
    pressedTargetRef.current = null;
    setReady(false);
    if (openKey === null) return;

    const openedAt = performance.now();
    readyAtRef.current = getTapReadyAt(openedAt, null);

    let rafId = 0;
    const tick = () => {
      if (performance.now() >= readyAtRef.current) {
        readyRef.current = true;
        setReady(true);
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    const onPointerDown = (e: PointerEvent) => {
      if (readyRef.current) {
        pressedTargetRef.current = e.target as Node;
      } else {
        readyAtRef.current = getTapReadyAt(openedAt, performance.now());
      }
    };
    window.addEventListener('pointerdown', onPointerDown, true);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, [openKey]);

  /** 受付後に、そのボタンの上で押し始めたクリックだけを通す（detail 0 はキーボード・支援技術） */
  const acceptClick = useCallback((e: MouseEvent<HTMLElement>): boolean => {
    if (!readyRef.current) return false;
    return e.detail === 0 || e.currentTarget.contains(pressedTargetRef.current);
  }, []);

  return { ready, readyRef, readyAtRef, acceptClick };
}
