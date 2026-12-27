export interface ConfigureProvider {
  provider_id: number;
  api_key?: string;
  base_url?: string;
}

export interface ProviderResponse {
  id: number;
  name: string;
  slug: string;
  base_url: string;
  is_active: boolean;
}

export interface UserProviderResponse {
  id: number;
  provider_id: number;
  provider_name: string;
  provider_slug: string;
  base_url?: string;
  is_active: boolean;
}

export interface CreateProvider {
  name: string;
  base_url?: string;
  api_key: string;
}
