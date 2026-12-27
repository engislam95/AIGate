import { useCallback } from "react";

import { useAppDispatch, useAppSelector } from "../store/hooks";

import {
  getProviders,
  createProvider,
  configureProvider,
  getConfigurations,
  removeProviderConfiguration,
} from "../store/features/providers/providers.actions";

export function useProviders() {
  const dispatch = useAppDispatch();
  const providers = useAppSelector((state) => state.providers);

  const fetchProviders = useCallback(
    () => dispatch(getProviders()),
    [dispatch],
  );

  const fetchConfigurations = useCallback(
    () => dispatch(getConfigurations()),
    [dispatch],
  );

  const removeConfiguration = useCallback(
    (providerId: number) => dispatch(removeProviderConfiguration(providerId)),
    [dispatch],
  );

  return {
    providers: providers.providers,
    loading: providers.loading,
    error: providers.error,

    createProvider: (payload: Parameters<typeof createProvider>[0]) =>
      dispatch(createProvider(payload)),

    configureProvider: (payload: Parameters<typeof configureProvider>[0]) =>
      dispatch(configureProvider(payload)),

    getProviders: fetchProviders,

    configurations: providers.configurations,
    getConfigurations: fetchConfigurations,
    removeConfiguration,
  };
}
