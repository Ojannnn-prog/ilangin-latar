"use client";

interface ResultActionsProps {
  resultUrl: string;
  originalFileName: string;
  onReset: () => void;
}

export default function ResultActions({
  resultUrl,
  originalFileName,
  onReset,
}: ResultActionsProps) {
  const downloadName = `${originalFileName.replace(/\.[^/.]+$/, "")}_no-bg.png`;

  return (
    <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 mt-6">
      {/* Download button */}
      <a
        href={resultUrl}
        download={downloadName}
        className="neo-btn bg-neo-blue text-neo-white px-8 py-3 font-heading text-base sm:text-lg inline-flex items-center justify-center gap-2 no-underline"
        aria-label={`Download ${downloadName}`}
      >
        <span aria-hidden="true">⬇</span>
        Download PNG
      </a>

      {/* Upload new image */}
      <button
        type="button"
        className="neo-btn bg-neo-yellow text-neo-black px-6 py-3 font-heading text-base inline-flex items-center justify-center gap-2"
        onClick={onReset}
      >
        <span aria-hidden="true">📸</span>
        Upload Baru
      </button>
    </div>
  );
}
