let injectedStore: { store: object; persistor: object };

export const injectStore = (_store: { store: object; persistor: object }) => {
  injectedStore = _store;
};

export const getInjectedStore = (): object | undefined => {
  return injectedStore?.store;
};

export const getCompleteStore = (): object | undefined => {
  return injectedStore;
};
