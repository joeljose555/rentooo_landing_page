import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const cursorRef = useRef(null);
  const positionRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const isDesktop = window.matchMedia("(pointer: fine)").matches;
    if (!isDesktop) return;

    setIsVisible(true);

    const handleMouseMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.dataset.cursor === "hover" ||
        target.closest("[data-cursor='hover']") ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.dataset.cursor === "hover" ||
        target.closest("[data-cursor='hover']") ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(false);
      }
    };

    const lerp = (start, end, factor) => start + (end - start) * factor;

    let animationId;
    const animate = () => {
      positionRef.current.x = lerp(
        positionRef.current.x,
        targetRef.current.x,
        0.15
      );
      positionRef.current.y = lerp(
        positionRef.current.y,
        targetRef.current.y,
        0.15
      );

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${positionRef.current.x}px, ${positionRef.current.y}px) translate(-50%, -50%)`;
      }

      animationId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      cancelAnimationFrame(animationId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-all duration-150 ${
        isHovering ? "w-7 h-7" : "w-3 h-3"
      }`}
      style={{
        willChange: "transform",
      }}
    >
      <div
        className={`absolute inset-0 rounded-full transition-all duration-150 ${
          isHovering
            ? "bg-transparent border-2 border-brand-orange"
            : "bg-brand-orange"
        }`}
      />
    </div>
  );
}
