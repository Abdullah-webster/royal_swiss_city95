import { useEffect, useRef, useState } from "react";

const EDGE_PROXIMITY_PX = 28;
const MIN_THUMB_HEIGHT = 44;

/**
 * Luxury gold & navy overlay scrollbar for desktop.
 * Appears only when the pointer approaches the right edge of the viewport
 * (or while dragging) and stays hidden on mobile / touch devices.
 */
export function CustomScrollbar() {
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
  });
  const [isVisible, setIsVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [thumbHeight, setThumbHeight] = useState(60);
  const [thumbTop, setThumbTop] = useState(0);
  const [hasOverflow, setHasOverflow] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const dragStartYRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const isNearEdgeRef = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px), (pointer: coarse)");
    const updateDevice = () => {
      const desktop = !media.matches;
      setIsDesktop(desktop);
      if (!desktop) {
        setIsVisible(false);
        setIsDragging(false);
      }
    };
    updateDevice();
    media.addEventListener("change", updateDevice);
    window.addEventListener("resize", updateDevice);
    return () => {
      media.removeEventListener("change", updateDevice);
      window.removeEventListener("resize", updateDevice);
    };
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    let rafId = 0;

    const updateMetrics = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const docEl = document.documentElement;
        const viewportH = window.innerHeight;
        const scrollH = Math.max(docEl.scrollHeight, document.body.scrollHeight);
        const maxScroll = scrollH - viewportH;

        if (maxScroll <= 4) {
          setHasOverflow(false);
          return;
        }

        setHasOverflow(true);
        const trackH = trackRef.current?.clientHeight || viewportH - 28;
        const nextThumbH = Math.max(
          MIN_THUMB_HEIGHT,
          Math.round((viewportH / scrollH) * trackH)
        );
        const ratio = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
        const maxThumbTop = Math.max(trackH - nextThumbH, 0);

        setThumbHeight(nextThumbH);
        setThumbTop(ratio * maxThumbTop);
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      const nearRight = e.clientX >= window.innerWidth - EDGE_PROXIMITY_PX;
      isNearEdgeRef.current = nearRight;
      if (nearRight || isDragging) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    const handleMouseLeave = () => {
      isNearEdgeRef.current = false;
      if (!isDragging) {
        setIsVisible(false);
      }
    };

    updateMetrics();
    window.addEventListener("scroll", updateMetrics, { passive: true });
    window.addEventListener("resize", updateMetrics);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    const resizeObserver = new ResizeObserver(updateMetrics);
    resizeObserver.observe(document.documentElement);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateMetrics);
      window.removeEventListener("resize", updateMetrics);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      resizeObserver.disconnect();
    };
  }, [isDesktop, isDragging]);

  useEffect(() => {
    if (!isDragging) return;

    const prevScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";

    const handleDragMove = (e: MouseEvent) => {
      const trackH = trackRef.current?.clientHeight || window.innerHeight - 28;
      const maxThumbTop = Math.max(trackH - thumbHeight, 1);
      const docEl = document.documentElement;
      const maxScroll = Math.max(docEl.scrollHeight, document.body.scrollHeight) - window.innerHeight;
      if (maxScroll <= 0) return;

      const deltaY = e.clientY - dragStartYRef.current;
      const scrollDelta = (deltaY / maxThumbTop) * maxScroll;
      window.scrollTo({
        top: dragStartScrollRef.current + scrollDelta,
        behavior: "instant" as ScrollBehavior,
      });
    };

    const handleDragEnd = () => {
      setIsDragging(false);
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
      if (!isNearEdgeRef.current) {
        setIsVisible(false);
      }
    };

    window.addEventListener("mousemove", handleDragMove);
    window.addEventListener("mouseup", handleDragEnd);
    return () => {
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
      window.removeEventListener("mousemove", handleDragMove);
      window.removeEventListener("mouseup", handleDragEnd);
    };
  }, [isDragging, thumbHeight]);

  if (!isDesktop || !hasOverflow) return null;

  const handleThumbMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragStartYRef.current = e.clientY;
    dragStartScrollRef.current = window.scrollY;
    setIsDragging(true);
    setIsVisible(true);
  };

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current || e.target !== trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const clickY = e.clientY - rect.top - thumbHeight / 2;
    const maxThumbTop = Math.max(rect.height - thumbHeight, 1);
    const ratio = Math.min(Math.max(clickY / maxThumbTop, 0), 1);
    const maxScroll =
      Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) -
      window.innerHeight;
    window.scrollTo({
      top: ratio * maxScroll,
      behavior: "instant" as ScrollBehavior,
    });
  };

  return (
    <div
      className={`rsc-luxury-scrollbar ${isVisible || isDragging ? "is-visible" : ""} ${isDragging ? "is-dragging" : ""}`}
      aria-hidden="true"
    >
      <div
        ref={trackRef}
        className="rsc-luxury-scrollbar__track"
        onClick={handleTrackClick}
      >
        <div
          className="rsc-luxury-scrollbar__thumb"
          style={{
            height: `${thumbHeight}px`,
            transform: `translate3d(0, ${thumbTop}px, 0)`,
          }}
          onMouseDown={handleThumbMouseDown}
        />
      </div>
    </div>
  );
}
