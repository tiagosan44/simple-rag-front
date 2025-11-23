import { useState, useCallback, useEffect } from 'react';
import { ask } from '../services/api';
import type { Message, SourceChunk } from '../types';

const STORAGE_KEY = 'rag-chat-history';

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);

  // Load messages from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        const messagesWithDates = parsed.map((msg: Omit<Message, 'timestamp'> & { timestamp: string }) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        }));
        setMessages(messagesWithDates);
        // Select the last assistant message if any
        const lastAssistant = messagesWithDates
          .filter((m: Message) => m.role === 'assistant')
          .pop();
        if (lastAssistant) {
          setSelectedMessageId(lastAssistant.id);
        }
      }
    } catch (err) {
      console.error('Failed to load chat history:', err);
    }
  }, []);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (err) {
      console.error('Failed to save chat history:', err);
    }
  }, [messages]);

  const sendMessage = useCallback(async (question: string, topK: number = 4) => {
    if (!question.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: question,
      timestamp: new Date(),
    };

    setMessages((prev: Message[]) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await ask(question, topK);
      
      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.answer,
        timestamp: new Date(),
        metadata: {
          source_chunks: response.source_chunks,
          raw_llm: response.raw_llm,
          prompt: response.prompt,
          latency_ms: response.latency_ms,
          model: response.model || undefined,
          usage: response.usage || undefined,
        },
      };

      setMessages((prev: Message[]) => [...prev, assistantMessage]);
      setSelectedMessageId(assistantMessage.id);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to get response';
      setError(errorMessage);
      
      const errorAssistantMessage: Message = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: `Error: ${errorMessage}`,
        timestamp: new Date(),
      };
      
      setMessages((prev: Message[]) => [...prev, errorAssistantMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setSelectedMessageId(null);
    setError(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.error('Failed to clear chat history:', err);
    }
  }, []);

  const getSelectedMessageChunks = useCallback((): SourceChunk[] => {
    if (!selectedMessageId) return [];
    const message = messages.find((m: Message) => m.id === selectedMessageId);
    return message?.metadata?.source_chunks || [];
  }, [selectedMessageId, messages]);

  return {
    messages,
    isLoading,
    error,
    selectedMessageId,
    setSelectedMessageId,
    sendMessage,
    clearChat,
    getSelectedMessageChunks,
  };
}

