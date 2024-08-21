const photosVersionSlice = {
  initialState: {
    versionToppingPhoto: 0,
  },
  reducers: {
    setVersion: (dataSet, action) => {
      return { ...dataSet, versionToppingPhoto: action.payload.version };
    },
  },
};

export default photosVersionSlice;
