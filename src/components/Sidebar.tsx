import { useState } from 'react';
import { RetrievedChunkCard, ChunkModal } from './RetrievedChunkCard';
import type { SourceChunk } from '../types';

interface SidebarProps {
  chunks: SourceChunk[];
  selectedMessageId: string | null;
}

export function Sidebar({ chunks, selectedMessageId }: SidebarProps) {
  const [selectedChunk, setSelectedChunk] = useState<SourceChunk | null>(null);

  if (!selectedMessageId) {
    return (
      <aside className="bg-gray-50 dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700 p-4">
        <div className="text-center text-gray-500 dark:text-gray-400 mt-8">
          <p>Select an assistant message to view retrieved chunks</p>
        </div>
      </aside>
    );
  }

  return (
    <aside
      className="bg-gray-50 dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700 p-4 overflow-y-auto"
      role="complementary"
      aria-label="Retrieved chunks sidebar"
    >
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Retrieved Chunks
      </h2>
      {chunks.length === 0 ? (
        <div className="text-center text-gray-500 dark:text-gray-400 mt-8">
          <p>No chunks retrieved for this message</p>
        </div>
      ) : (
        <div className="space-y-3">
          {chunks.map((chunk) => (
            <RetrievedChunkCard
              key={chunk.id}
              chunk={chunk}
              onViewFull={setSelectedChunk}
            />
          ))}
        </div>
      )}
      <ChunkModal chunk={selectedChunk} onClose={() => setSelectedChunk(null)} />
    </aside>
  );
}

