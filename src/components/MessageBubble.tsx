import { useState } from 'react';
import type { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  debugMode: boolean;
}

export function MessageBubble({ message, debugMode }: MessageBubbleProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isUser = message.role === 'user';
  const hasMetadata = message.metadata && message.role === 'assistant';

  return (
    <div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-fade-in`}
      role="article"
      aria-label={`Message from ${message.role}`}
    >
      <div
        className={`max-w-[80%] rounded-lg px-4 py-3 ${
          isUser
            ? 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white'
            : 'bg-blue-500 dark:bg-blue-600 text-white'
        }`}
      >
        <div className="flex items-start gap-2">
          <div className="flex-1">
            <div className="text-sm font-medium mb-1 opacity-80">
              {isUser ? 'You' : 'Assistant'}
            </div>
            <div className="whitespace-pre-wrap break-words">{message.content}</div>
            {hasMetadata && (
              <div className="mt-2 pt-2 border-t border-opacity-20">
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-xs opacity-75 hover:opacity-100 flex items-center gap-1"
                  aria-expanded={isExpanded}
                >
                  <svg
                    className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                  Details
                </button>
              </div>
            )}
          </div>
        </div>

        {hasMetadata && isExpanded && (
          <div className="mt-3 pt-3 border-t border-opacity-20 space-y-3 text-xs">
            {message.metadata?.latency_ms !== undefined && (
              <div>
                <span className="font-semibold">Latency:</span>{' '}
                {message.metadata.latency_ms}ms
              </div>
            )}
            {message.metadata?.model && (
              <div>
                <span className="font-semibold">Model:</span> {message.metadata.model}
              </div>
            )}
            {message.metadata?.usage && (
              <div>
                <span className="font-semibold">Tokens:</span>{' '}
                {message.metadata.usage.total_tokens} (prompt:{' '}
                {message.metadata.usage.prompt_tokens}, completion:{' '}
                {message.metadata.usage.completion_tokens})
              </div>
            )}
            {message.metadata?.source_chunks && (
              <div>
                <span className="font-semibold">Retrieved Chunks:</span>{' '}
                {message.metadata.source_chunks.length}
              </div>
            )}
          </div>
        )}

        {hasMetadata && debugMode && isExpanded && (
          <div className="mt-4 pt-4 border-t border-opacity-20 space-y-4 text-xs">
            {message.metadata?.prompt && (
              <div>
                <div className="font-semibold mb-2">Prompt sent to LLM:</div>
                <pre className="bg-black bg-opacity-20 rounded p-2 overflow-x-auto text-xs">
                  {message.metadata.prompt}
                </pre>
              </div>
            )}
            {message.metadata?.raw_llm && (
              <div>
                <div className="font-semibold mb-2">Raw LLM Response:</div>
                <pre className="bg-black bg-opacity-20 rounded p-2 overflow-x-auto text-xs">
                  {message.metadata.raw_llm}
                </pre>
              </div>
            )}
            {message.metadata?.source_chunks && message.metadata.source_chunks.length > 0 && (
              <div>
                <div className="font-semibold mb-2">Retrieved Context (top-k):</div>
                <div className="space-y-2">
                  {message.metadata.source_chunks.map((chunk, idx) => (
                    <div
                      key={chunk.id}
                      className="bg-black bg-opacity-10 rounded p-2 text-xs"
                    >
                      <div className="font-mono text-opacity-75 mb-1">
                        [{idx + 1}] {chunk.id} (score: {chunk.score.toFixed(4)})
                      </div>
                      <div className="text-opacity-90 line-clamp-2">
                        {chunk.text.substring(0, 200)}
                        {chunk.text.length > 200 && '...'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}


