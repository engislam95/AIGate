import { useCallback } from "react";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import { getModels } from "../store/features/models/models.actions";
import { clearModels } from "../store/features/models/models.slice";

export function useModels() {
  const dispatch = useAppDispatch();
  const models = useAppSelector((state) => state.models);

  const fetchModels = useCallback(
    (providerId: number) => dispatch(getModels(providerId)),
    [dispatch],
  );

  const resetModels = useCallback(() => dispatch(clearModels()), [dispatch]);

  return {
    models: models.models,
    loading: models.loading,
    error: models.error,
    getModels: fetchModels,
    clearModels: resetModels,
  };
}
