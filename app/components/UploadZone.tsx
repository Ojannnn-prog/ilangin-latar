"use client";

import { useState, useRef, useCallback } from "react";

const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

interface UploadZoneProps {
  onFileSelected: (file: File) => void;
  disabled?: boolean;
}

export default function UploadZone({ onFileSelected, disabled = false }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragCounterRef = useRef(0);

  const validateFile = useCallback((file: File): string | null => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return "Format tidak didukung. Gunakan PNG, JPG, atau WEBP.";
    }
    if (file.size > MAX_FILE_SIZE) {
      return `File terlalu besar (${(file.size / 1024 / 1024).toFixed(1)}MB). Maksimal 10MB.`;
    }
    return null;
  }, []);

  const handleFile = useCallback(
    (file: File) => {
      setError(null);
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      onFileSelected(file);
    },
    [validateFile, onFileSelected]
  );

  const handleDragEnter = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (disabled) return;
      dragCounterRef.current += 1;
      if (dragCounterRef.current === 1) {
        setIsDragging(true);
        setError(null);
      }
    },
    [disabled]
  );

  const handleDragLeave = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (disabled) return;
      dragCounterRef.current -= 1;
      if (dragCounterRef.current === 0) {
        setIsDragging(false);
      }
    },
    [disabled]
  );

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
    },
    []
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (disabled) return;
      setIsDragging(false);
      dragCounterRef.current = 0;

      const files = e.dataTransfer.files;
      if (files && files.length > 0) {
        handleFile(files[0]);
      }
    },
    [disabled, handleFile]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        handleFile(files[0]);
      }
      // Reset input so same file can be selected again
      e.target.value = "";
    },
    [handleFile]
  );

  const handleClick = useCallback(() => {
    if (disabled) return;
    fileInputRef.current?.click();
  }, [disabled]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (disabled) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInputRef.current?.click();
      }
    },
    [disabled]
  );

  return (
    <section className="w-full max-w-2xl mx-auto px-4">
      <div className="neo-card bg-neo-white p-4 sm:p-6 md:p-8">
        {/* Drop zone */}
        <div
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-label="Area upload gambar. Klik atau drag file gambar ke sini."
          className={`
            relative border-[3px] border-dashed rounded-none p-8 sm:p-10 md:p-14
            transition-all duration-150 ease-out
            ${disabled ? "opacity-50 cursor-not-allowed border-gray-400" : "cursor-pointer"}
            ${
              isDragging
                ? "border-neo-black bg-neo-yellow/30 scale-[1.02] shadow-neo-lg"
                : "border-neo-black bg-neo-gray hover:bg-neo-yellow/10 hover:border-neo-blue"
            }
          `}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={handleClick}
          onKeyDown={handleKeyDown}
        >
          {/* Upload icon */}
          <div
            className={`
              text-5xl sm:text-6xl md:text-7xl mb-4 select-none text-center
              transition-transform duration-200
              ${isDragging ? "scale-110 -rotate-6" : ""}
            `}
            aria-hidden="true"
          >
            {isDragging ? "🎯" : "📸"}
          </div>

          {/* Instructions */}
          <p className="font-heading text-xl sm:text-2xl font-bold mb-2 text-center">
            {isDragging ? "Lepaskan di sini!" : "Drop gambar di sini"}
          </p>
          <p className="font-body text-sm sm:text-base text-gray-600 text-center">
            atau klik untuk pilih file
          </p>

          {/* Accepted formats */}
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {["PNG", "JPG", "WEBP"].map((format) => (
              <span
                key={format}
                className="font-body text-xs font-bold bg-neo-white neo-border px-2 py-0.5"
              >
                {format}
              </span>
            ))}
            <span className="font-body text-xs text-gray-500 self-center">
              max 10MB
            </span>
          </div>

          {/* Upload button */}
          <div className="flex justify-center mt-6">
            <button
              type="button"
              className={`
                neo-btn bg-neo-blue text-neo-white px-6 sm:px-8 py-2.5 sm:py-3
                font-heading text-base sm:text-lg
                ${disabled ? "pointer-events-none opacity-50" : ""}
              `}
              onClick={(e) => {
                e.stopPropagation();
                handleClick();
              }}
              disabled={disabled}
              aria-label="Upload gambar"
            >
              ↑ Upload Gambar
            </button>
          </div>

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
            onChange={handleInputChange}
            className="hidden"
            aria-hidden="true"
            disabled={disabled}
          />
        </div>

        {/* Error message */}
        {error && (
          <div
            className="mt-4 bg-neo-magenta/10 neo-border border-neo-magenta p-3 flex items-center gap-2"
            role="alert"
          >
            <span className="text-lg" aria-hidden="true">⚠️</span>
            <p className="font-body text-sm font-bold text-neo-magenta">{error}</p>
          </div>
        )}
      </div>

      {/* Footer info */}
      <p className="font-body text-xs sm:text-sm mt-6 text-center text-gray-500">
        100% gratis • Diproses di browser • Tanpa upload ke server
      </p>
    </section>
  );
}
