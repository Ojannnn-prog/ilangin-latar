"use client";

import { useState, useCallback, useRef } from "react";

export type ProcessingStatus =
  | "idle"
  | "loading"     // model sedang di-download
  | "processing"  // gambar sedang diproses
  | "done"
  | "error";

export interface ProgressInfo {
  key: string;
  current: number;
  total: number;
  percentage: number;
}

interface UseBackgroundRemovalReturn {
  status: ProcessingStatus;
  progress: ProgressInfo | null;
  resultBlob: Blob | null;
  resultUrl: string | null;
  error: string | null;
  processImage: (file: File) => Promise<void>;
  reset: () => void;
}

export function useBackgroundRemoval(): UseBackgroundRemovalReturn {
  const [status, setStatus] = useState<ProcessingStatus>("idle");
  const [progress, setProgress] = useState<ProgressInfo | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultUrlRef = useRef<string | null>(null);

  const reset = useCallback(() => {
    if (resultUrlRef.current) {
      URL.revokeObjectURL(resultUrlRef.current);
      resultUrlRef.current = null;
    }
    setStatus("idle");
    setProgress(null);
    setResultBlob(null);
    setResultUrl(null);
    setError(null);
  }, []);

  const processImage = useCallback(async (file: File) => {
    // Reset previous state
    if (resultUrlRef.current) {
      URL.revokeObjectURL(resultUrlRef.current);
      resultUrlRef.current = null;
    }
    setResultBlob(null);
    setResultUrl(null);
    setError(null);
    setStatus("loading");
    setProgress(null);

    try {
      // Dynamic import — only load the heavy WASM module when needed
      const { removeBackground } = await import("@imgly/background-removal");

      setStatus("processing");

      const blob = await removeBackground(file, {
        output: {
          format: "image/png",
          quality: 1,
        },
        progress: (key: string, current: number, total: number) => {
          const percentage = total > 0 ? Math.round((current / total) * 100) : 0;
          setProgress({ key, current, total, percentage });

          // Detect when model download transitions to actual processing
          if (key.includes("compute") || key.includes("inference")) {
            setStatus("processing");
          }
        },
      });

      const url = URL.createObjectURL(blob);
      resultUrlRef.current = url;

      setResultBlob(blob);
      setResultUrl(url);
      setStatus("done");
      setProgress(null);
    } catch (err) {
      console.error("Background removal failed:", err);
      setStatus("error");

      let errorMessage = "Gagal memproses gambar. Silakan coba lagi.";
      if (err instanceof Error) {
        if (err.message.includes("Failed to fetch") || err.message.includes("NetworkError")) {
          errorMessage =
            "Gagal mengunduh model AI. Pastikan koneksi internet stabil, lalu coba lagi. Model akan di-cache setelah download pertama.";
        } else {
          errorMessage = err.message;
        }
      }
      setError(errorMessage);
    }
  }, []);

  return {
    status,
    progress,
    resultBlob,
    resultUrl,
    error,
    processImage,
    reset,
  };
}
