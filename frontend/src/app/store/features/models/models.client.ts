import { apiClient } from "../../../api/apiClient";

import type { ModelResponse } from "./models.types";

export const modelsClient = {
  getModels: async (providerId: number): Promise<ModelResponse[]> => {
    const { data } = await apiClient.get<ModelResponse[]>(
      `/models/${providerId}`,
    );

    return data;
  },
};
