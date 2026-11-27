/**
 * Nested overflow containers (overflow-y-auto / overflow-x-auto) swallow
 * wheel events even when they cannot scroll further — so the page feels
 * like "scroll sometimes works, sometimes doesn't". Forward to window.
 */
export function attachWheelPassthrough(el: HTMLElement): () => void {
  const onWheel = (e: WheelEvent) => {
    // Trackpads send both axes; only intervene for mostly-vertical intent.
    if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;

    const canScrollY = el.scrollHeight > el.clientHeight + 1;
    if (!canScrollY) {
      e.preventDefault();
      window.scrollBy(0, e.deltaY);
      return;
    }

    const atTop = el.scrollTop <= 0;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) {
      e.preventDefault();
      window.scrollBy(0, e.deltaY);
    }
  };

  el.addEventListener("wheel", onWheel, { passive: false });
  return () => el.removeEventListener("wheel", onWheel);
}
