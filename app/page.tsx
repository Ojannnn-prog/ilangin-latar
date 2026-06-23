"use client";

import { useState, useCallback } from "react";
import Header from "./components/Header";
import UploadZone from "./components/UploadZone";
import ProcessingOverlay from "./components/ProcessingOverlay";
import BeforeAfterSlider from "./components/BeforeAfterSlider";
import ResultActions from "./components/ResultActions";
import { useBackgroundRemoval } from "./hooks/useBackgroundRemoval";

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const {
    status,
    progress,
    resultBlob,
    resultUrl,
    error: processingError,
    processImage,
    reset: resetProcessing,
  } = useBackgroundRemoval();

  const handleFileSelected = useCallback(
    (file: File) => {
      setSelectedFile(file);
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return URL.createObjectURL(file);
      });
      resetProcessing();
    },
    [resetProcessing]
  );

  const handleReset = useCallback(() => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    resetProcessing();
  }, [previewUrl, resetProcessing]);

  const handleProcess = useCallback(() => {
    if (selectedFile) {
      processImage(selectedFile);
    }
  }, [selectedFile, processImage]);

  const isProcessing = status === "loading" || status === "processing";

  return (
    <main className="flex-1 flex flex-col items-center">
      <Header />

      {/* ==============================
          STATE 1: No file — Upload Zone
          ============================== */}
      {!selectedFile && <UploadZone onFileSelected={handleFileSelected} />}

      {/* ==============================
          STATE 2+: File selected
          ============================== */}
      {selectedFile && (
        <section className="w-full max-w-2xl mx-auto px-4 mb-8">
          {/* --- Processing overlay --- */}
          {isProcessing && (
            <div className="mb-6">
              <ProcessingOverlay status={status} progress={progress} />
            </div>
          )}

          {/* --- Error state --- */}
          {status === "error" && processingError && (
            <div className="mb-6 neo-card bg-neo-magenta/10 p-4 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="text-2xl shrink-0" aria-hidden="true">
                  ❌
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-neo-magenta mb-1">
                    Gagal Memproses
                  </h3>
                  <p className="font-body text-sm text-gray-700">
                    {processingError}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mt-4">
                <button
                  type="button"
                  className="neo-btn bg-neo-blue text-neo-white px-6 py-2 font-heading text-sm"
                  onClick={handleProcess}
                >
                  🔄 Coba Lagi
                </button>
                <button
                  type="button"
                  className="neo-btn bg-neo-white px-6 py-2 font-heading text-sm"
                  onClick={handleReset}
                >
                  ↩ Upload Baru
                </button>
              </div>
            </div>
          )}

          {/* --- Result: Before/After Slider --- */}
          {!isProcessing && status === "done" && resultUrl && previewUrl && (
            <div className="neo-card bg-neo-white p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-lg sm:text-xl font-bold">
                  ✅ Background Dihapus!
                </h2>
              </div>

              <BeforeAfterSlider
                beforeSrc={previewUrl}
                afterSrc={resultUrl}
                beforeAlt={`Original: ${selectedFile.name}`}
                afterAlt={`Hasil: ${selectedFile.name} tanpa background`}
              />

              <ResultActions
                resultUrl={resultUrl}
                originalFileName={selectedFile.name}
                onReset={handleReset}
              />
            </div>
          )}

          {/* --- Pre-process: Preview + Hapus Background button --- */}
          {!isProcessing && status !== "done" && status !== "error" && (
            <div className="neo-card bg-neo-white p-4 sm:p-6">
              {/* Header row */}
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-lg sm:text-xl font-bold">
                  🖼️ Gambar dipilih
                </h2>
                <button
                  type="button"
                  className="neo-btn bg-neo-white px-4 py-1.5 font-heading text-sm"
                  onClick={handleReset}
                >
                  ✕ Ganti
                </button>
              </div>

              {/* File info */}
              <div className="flex items-center gap-3 mb-4 bg-neo-gray p-3 neo-border">
                <span className="text-2xl shrink-0" aria-hidden="true">
                  🖼️
                </span>
                <div className="font-body text-sm overflow-hidden">
                  <p className="font-bold truncate">{selectedFile.name}</p>
                  <p className="text-gray-500">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB •{" "}
                    {selectedFile.type.split("/")[1]?.toUpperCase()}
                  </p>
                </div>
              </div>

              {/* Image preview */}
              {previewUrl && (
                <div className="neo-border overflow-hidden bg-neo-gray">
                  <img
                    src={previewUrl}
                    alt={`Preview: ${selectedFile.name}`}
                    className="w-full h-auto max-h-[400px] object-contain"
                  />
                </div>
              )}

              {/* Process button */}
              <div className="flex justify-center mt-6">
                <button
                  type="button"
                  className="neo-btn bg-neo-green text-neo-black px-8 py-3 font-heading text-lg"
                  onClick={handleProcess}
                >
                  🚀 Hapus Background
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
