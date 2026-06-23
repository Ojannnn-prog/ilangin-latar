"use client";

import { useState, useRef, useCallback, useEffect } from "react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt = "Original",
  afterAlt = "Background removed",
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  // Mouse events
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      setIsDragging(true);
      updatePosition(e.clientX);
    },
    [updatePosition]
  );

  // Touch events
  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      setIsDragging(true);
      if (e.touches.length > 0) {
        updatePosition(e.touches[0].clientX);
      }
    },
    [updatePosition]
  );

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      e.preventDefault();
      updatePosition(e.clientX);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePosition(e.touches[0].clientX);
      }
    };

    const handleEnd = () => {
      setIsDragging(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleEnd);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleEnd);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleEnd);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleEnd);
    };
  }, [isDragging, updatePosition]);

  // Keyboard accessibility
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    const step = 2;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPosition((prev) => Math.max(0, prev - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPosition((prev) => Math.min(100, prev + step));
    }
  }, []);

  return (
    <div className="w-full">
      {/* Labels */}
      <div className="flex justify-between mb-3">
        <span className="font-heading text-sm sm:text-base font-bold bg-neo-white neo-border px-3 py-1 shadow-neo-sm">
          📷 Original
        </span>
        <span className="font-heading text-sm sm:text-base font-bold bg-neo-green neo-border px-3 py-1 shadow-neo-sm">
          ✨ Hasil
        </span>
      </div>

      {/* Slider container */}
      <div
        ref={containerRef}
        className="relative neo-border shadow-neo overflow-hidden select-none cursor-col-resize"
        style={{ touchAction: "pan-y" }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        role="slider"
        aria-label="Before and after comparison slider"
        aria-valuenow={Math.round(sliderPosition)}
        aria-valuemin={0}
        aria-valuemax={100}
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {/* After image (bottom layer) — with checkerboard */}
        <div className="relative w-full checkerboard">
          <img
            src={afterSrc}
            alt={afterAlt}
            className="w-full h-auto block max-h-[500px] object-contain"
            draggable={false}
          />
        </div>

        {/* Before image (top layer) — clipped */}
        <div
          className="absolute inset-0"
          style={{
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
          }}
        >
          <div className="relative w-full h-full bg-neo-gray">
            <img
              src={beforeSrc}
              alt={beforeAlt}
              className="w-full h-auto block max-h-[500px] object-contain"
              draggable={false}
            />
          </div>
        </div>

        {/* Slider handle line */}
        <div
          className="absolute top-0 bottom-0 w-[3px] bg-neo-black z-10 pointer-events-none"
          style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
        >
          {/* Handle grip */}
          <div
            className={`
              absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
              w-10 h-10 sm:w-12 sm:h-12
              bg-neo-white neo-border shadow-neo
              flex items-center justify-center
              pointer-events-auto cursor-col-resize
              transition-transform duration-100
              ${isDragging ? "scale-110 bg-neo-yellow" : "hover:scale-105 hover:bg-neo-yellow/50"}
            `}
          >
            <span className="font-heading text-sm sm:text-base font-black select-none" aria-hidden="true">
              ⟨⟩
            </span>
          </div>
        </div>
      </div>

      {/* Instruction hint */}
      <p className="font-body text-xs text-gray-500 text-center mt-3">
        ← Geser handle untuk membandingkan →
      </p>
    </div>
  );
}
