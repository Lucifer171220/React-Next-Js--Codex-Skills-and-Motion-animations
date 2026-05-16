"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

const trailCount = 5;

const interactiveSelector =
  "a, button, input, textarea, select, [role='button'], [tabindex]:not([tabindex='-1'])";

export default function GameCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const trailRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const frameRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const cursorPointRef = useRef({ x: 0, y: 0 });
  const trailPointsRef = useRef(
    Array.from({ length: trailCount }, () => ({ x: 0, y: 0 }))
  );
  const [isEnabled, setIsEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!canHover || reducedMotion) {
      return;
    }

    setIsEnabled(true);
    document.documentElement.classList.add("game-cursor-active");

    const moveCursor = () => {
      const cursor = cursorRef.current;

      cursorPointRef.current.x +=
        (targetRef.current.x - cursorPointRef.current.x) * 0.24;
      cursorPointRef.current.y +=
        (targetRef.current.y - cursorPointRef.current.y) * 0.24;

      if (cursor) {
        cursor.style.transform = `translate3d(${cursorPointRef.current.x}px, ${cursorPointRef.current.y}px, 0) translate(-50%, -50%)`;
      }

      trailPointsRef.current.forEach((point, index) => {
        const previousPoint =
          index === 0 ? cursorPointRef.current : trailPointsRef.current[index - 1];

        point.x += (previousPoint.x - point.x) * 0.18;
        point.y += (previousPoint.y - point.y) * 0.18;

        const trail = trailRefs.current[index];
        if (trail) {
          trail.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%)`;
        }
      });

      frameRef.current = window.requestAnimationFrame(moveCursor);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const targetElement = event.target instanceof Element ? event.target : null;

      targetRef.current.x = event.clientX;
      targetRef.current.y = event.clientY;
      setIsVisible(true);
      setIsInteractive(Boolean(targetElement?.closest(interactiveSelector)));
    };

    const handlePointerDown = () => setIsPressed(true);
    const handlePointerUp = () => setIsPressed(false);
    const handlePointerLeave = () => setIsVisible(false);
    const handlePointerEnter = () => setIsVisible(true);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    document.documentElement.addEventListener("pointerenter", handlePointerEnter);

    frameRef.current = window.requestAnimationFrame(moveCursor);

    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }

      document.documentElement.classList.remove("game-cursor-active");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      document.documentElement.removeEventListener("pointerenter", handlePointerEnter);
    };
  }, []);

  if (!isEnabled) {
    return null;
  }

  return (
    <>
      {Array.from({ length: trailCount }).map((_, index) => (
        <span
          key={index}
          ref={(node) => {
            trailRefs.current[index] = node;
          }}
          className="game-cursor-trail"
          style={{ "--trail-index": index } as CSSProperties}
          aria-hidden="true"
        />
      ))}

      <div
        ref={cursorRef}
        className={[
          "game-cursor",
          isVisible ? "is-visible" : "",
          isPressed ? "is-pressed" : "",
          isInteractive ? "is-interactive" : ""
        ]
          .filter(Boolean)
          .join(" ")}
        aria-hidden="true"
      >
        <span className="game-cursor-glow" />
        <span className="game-cursor-grip game-cursor-grip-left" />
        <span className="game-cursor-grip game-cursor-grip-right" />
        <span className="game-cursor-body">
          <span className="game-cursor-dpad">
            <span />
            <span />
          </span>
          <span className="game-cursor-buttons">
            <span />
            <span />
          </span>
        </span>
      </div>
    </>
  );
}
