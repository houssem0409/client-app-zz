const walletSlice = {
  initialState: {
    sold: 0,
  },
  reducers: {
    setSolde: (dataSet, action) => {
      return { ...dataSet, sold: action.payload };
    },
  },
};

export default walletSlice;
