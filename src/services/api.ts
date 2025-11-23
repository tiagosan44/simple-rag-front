import type {
  AskRequest,
  AskResponse,
  EmbedRequest,
  EmbedResponse,
  SearchRequest,
  SearchResponse,
  ErrorResponse,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let errorMessage = `Server error: ${response.status}`;
    try {
      const errorData: ErrorResponse = await response.json();
      errorMessage = errorData.error?.message || errorMessage;
    } catch {
      // If response is not JSON, use status text
      errorMessage = response.statusText || errorMessage;
    }
    throw new Error(errorMessage);
  }
  return response.json();
}

export async function ask(
  question: string,
  top_k: number = 4,
  temperature: number = 0.0
): Promise<AskResponse> {
  const request: AskRequest = {
    question,
    top_k,
    temperature,
  };

  const res = await fetch(`${API_BASE_URL}/api/ask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  return handleResponse<AskResponse>(res);
}

export async function embed(
  text: string,
  debug: boolean = false
): Promise<EmbedResponse> {
  const request: EmbedRequest = {
    text,
    debug,
  };

  const res = await fetch(`${API_BASE_URL}/api/embed`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  return handleResponse<EmbedResponse>(res);
}

export async function search(
  query: string,
  top_k: number = 5
): Promise<SearchResponse> {
  const request: SearchRequest = {
    query,
    top_k,
  };

  const res = await fetch(`${API_BASE_URL}/api/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  return handleResponse<SearchResponse>(res);
}


