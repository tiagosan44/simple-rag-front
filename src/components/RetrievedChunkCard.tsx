import type { SourceChunk } from '../types';

interface RetrievedChunkCardProps {
  chunk: SourceChunk;
  onViewFull?: (chunk: SourceChunk) => void;
}

export function RetrievedChunkCard({ chunk, onViewFull }: RetrievedChunkCardProps) {
  const truncatedText = chunk.text.length > 150 
    ? chunk.text.substring(0, 150) + '...' 
    : chunk.text;

  const scorePercentage = (chunk.score * 100).toFixed(1);

  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow cursor-pointer"
      onClick={() => onViewFull?.(chunk)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onViewFull?.(chunk);
        }
      }}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="text-xs font-mono text-gray-500 dark:text-gray-400 mb-1">
            ID: {chunk.id}
            {chunk.chunk_index !== null && chunk.chunk_index !== undefined && (
              <span className="ml-2">Chunk #{chunk.chunk_index}</span>
            )}
          </div>
          {chunk.source && (
            <div className="text-xs text-gray-400 dark:text-gray-500 mb-1">
              Source: {chunk.source}
            </div>
          )}
        </div>
        <div className="ml-2 flex items-center">
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            {scorePercentage}%
          </span>
        </div>
      </div>
      <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">
        {truncatedText}
      </p>
      {chunk.text.length > 150 && (
        <button className="mt-2 text-xs text-blue-600 dark:text-blue-400 hover:underline">
          Ver completo →
        </button>
      )}
    </div>
  );
}

interface ChunkModalProps {
  chunk: SourceChunk | null;
  onClose: () => void;
}

export function ChunkModal({ chunk, onClose }: ChunkModalProps) {
  if (!chunk) return null;

  const scorePercentage = (chunk.score * 100).toFixed(1);

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="chunk-modal-title"
    >
      <div 
        className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h2 id="chunk-modal-title" className="text-xl font-semibold text-gray-900 dark:text-white">
              Chunk Details
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              aria-label="Close modal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="mt-4 space-y-2">
            <div className="text-sm">
              <span className="font-mono text-gray-600 dark:text-gray-400">ID:</span>
              <span className="ml-2 text-gray-900 dark:text-white">{chunk.id}</span>
            </div>
            {chunk.chunk_index !== null && chunk.chunk_index !== undefined && (
              <div className="text-sm">
                <span className="text-gray-600 dark:text-gray-400">Chunk Index:</span>
                <span className="ml-2 text-gray-900 dark:text-white">{chunk.chunk_index}</span>
              </div>
            )}
            {chunk.source && (
              <div className="text-sm">
                <span className="text-gray-600 dark:text-gray-400">Source:</span>
                <span className="ml-2 text-gray-900 dark:text-white">{chunk.source}</span>
              </div>
            )}
            <div className="text-sm">
              <span className="text-gray-600 dark:text-gray-400">Similarity Score:</span>
              <span className="ml-2 font-semibold text-blue-600 dark:text-blue-400">
                {scorePercentage}% ({chunk.score.toFixed(4)})
              </span>
            </div>
          </div>
        </div>
        <div className="p-6 overflow-y-auto max-h-[calc(80vh-200px)]">
          <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
            {chunk.text}
          </p>
        </div>
      </div>
    </div>
  );
}


