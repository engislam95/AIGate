export interface ChatRequest {
  provider_id: number;
  model: string;
  message: string;
}

export interface ChatResponse {
  response: string;
  provider: string;
  model: string;
}
