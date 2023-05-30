const walletSlice = {
  initialState: {
    sold: 0.000,
  },
  reducers: {
    setSolde: (dataSet, action) => {
      return { ...dataSet, sold: action.payload };
    },
  },
};

export default walletSlice;
