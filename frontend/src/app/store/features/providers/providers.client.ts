import { apiClient } from "../../../api/apiClient";

import type {
  ConfigureProvider,
  CreateProvider,
  ProviderResponse,
  UserProviderResponse,
} from "./providers.types";

export const providersClient = {
  createProvider: async (
    payload: CreateProvider,
  ): Promise<ProviderResponse> => {
    const { data } = await apiClient.post<ProviderResponse>(
      "/providers",
      payload,
    );

    return data;
  },

  getProviders: async (): Promise<ProviderResponse[]> => {
    const { data } = await apiClient.get<ProviderResponse[]>("/providers");

    return data;
  },

  configureProvider: async (
    payload: ConfigureProvider,
  ): Promise<UserProviderResponse> => {
    const { data } = await apiClient.post<UserProviderResponse>(
      "/providers/configurations",
      payload,
    );

    return data;
  },

  getConfigurations: async (): Promise<UserProviderResponse[]> => {
    const { data } = await apiClient.get<UserProviderResponse[]>(
      "/providers/configurations",
    );

    return data;
  },

  removeConfiguration: async (providerId: number): Promise<void> => {
    await apiClient.delete(`/providers/configurations/${providerId}`);
  },
};
