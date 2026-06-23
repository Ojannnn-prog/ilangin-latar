"use client";

import type { ProcessingStatus, ProgressInfo } from "../hooks/useBackgroundRemoval";

interface ProcessingOverlayProps {
  status: ProcessingStatus;
  progress: ProgressInfo | null;
}

const STATUS_LABELS: Record<string, string> = {
  loading: "Memuat model AI...",
  processing: "Menghapus background...",
};

function getProgressLabel(progress: ProgressInfo | null, status: ProcessingStatus): string {
  if (!progress) return STATUS_LABELS[status] || "Memproses...";

  const { key, percentage } = progress;

  if (key.includes("download") || key.includes("fetch")) {
    return `Mengunduh model AI... ${percentage}%`;
  }
  if (key.includes("compute") || key.includes("inference")) {
    return `Menghapus background... ${percentage}%`;
  }

  return `${STATUS_LABELS[status] || "Memproses..."} ${percentage}%`;
}

export default function ProcessingOverlay({ status, progress }: ProcessingOverlayProps) {
  if (status !== "loading" && status !== "processing") return null;

  const label = getProgressLabel(progress, status);
  const percentage = progress?.percentage ?? null;

  return (
    <div className="neo-card bg-neo-white p-6 sm:p-8 text-center">
      {/* Animated icon */}
      <div className="mb-6">
        <div className="inline-block animate-bounce">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-neo-yellow neo-border shadow-neo flex items-center justify-center text-4xl sm:text-5xl mx-auto">
            {status === "loading" ? "⏳" : "✨"}
          </div>
        </div>
      </div>

      {/* Status text */}
      <h2 className="font-heading text-xl sm:text-2xl font-bold mb-2">
        {status === "loading" ? "Menyiapkan AI..." : "Sedang Memproses!"}
      </h2>
      <p className="font-body text-sm sm:text-base text-gray-600 mb-6">
        {label}
      </p>

      {/* Progress bar */}
      <div className="w-full max-w-md mx-auto">
        <div className="neo-border bg-neo-gray h-8 sm:h-10 relative overflow-hidden">
          {/* Animated fill */}
          <div
            className={`
              h-full transition-all duration-300 ease-out
              ${status === "loading" ? "bg-neo-blue" : "bg-neo-green"}
            `}
            style={{
              width: percentage !== null ? `${Math.max(percentage, 3)}%` : "0%",
            }}
          />

          {/* Percentage text overlay */}
          {percentage !== null && (
            <span className="absolute inset-0 flex items-center justify-center font-heading text-sm sm:text-base font-bold">
              {percentage}%
            </span>
          )}

          {/* Indeterminate animation when no percentage */}
          {percentage === null && (
            <div className="absolute inset-0 overflow-hidden">
              <div
                className="h-full w-1/3 bg-neo-yellow/60 animate-pulse"
                style={{
                  animation: "indeterminate 1.5s ease-in-out infinite",
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="mt-6 bg-neo-purple/10 neo-border p-3 max-w-md mx-auto">
        <p className="font-body text-xs sm:text-sm">
          <span className="font-bold">💡 Tip:</span>{" "}
          {status === "loading"
            ? "Model AI diunduh sekali dan di-cache di browser. Proses berikutnya akan lebih cepat!"
            : "Pemrosesan dilakukan 100% di browser Anda. Gambar tidak dikirim ke server mana pun."}
        </p>
      </div>
    </div>
  );
}
