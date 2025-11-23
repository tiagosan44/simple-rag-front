// Request types
export interface AskRequest {
  question: string;
  top_k?: number;
  temperature?: number;
}

export interface EmbedRequest {
  text: string;
  debug?: boolean;
}

export interface SearchRequest {
  query: string;
  top_k?: number;
}

// Response types
export interface SourceChunk {
  id: string;
  text: string;
  score: number;
  chunk_index?: number | null;
  source?: string | null;
}

export interface Usage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

export interface AskResponse {
  answer: string;
  source_chunks: SourceChunk[];
  raw_llm: string;
  prompt: string;
  latency_ms: number;
  model?: string | null;
  usage?: Usage | null;
}

export interface EmbedResponse {
  embedding_id: string;
  vector_dim: number;
  vector?: number[] | null;
}

export interface SearchResult {
  id: string;
  text: string;
  score: number;
  chunk_index?: number | null;
  source?: string | null;
}

export interface SearchResponse {
  results: SearchResult[];
}

export interface ErrorBody {
  code: string;
  message: string;
  details?: Record<string, any> | null;
  trace_id?: string | null;
}

export interface ErrorResponse {
  error: ErrorBody;
}

// Frontend types
export type MessageRole = 'user' | 'assistant';

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  metadata?: {
    source_chunks?: SourceChunk[];
    raw_llm?: string;
    prompt?: string;
    latency_ms?: number;
    model?: string;
    usage?: Usage;
  };
}

export type Environment = 'local' | 'staging';


