const testStore = {
  initialState: {
    buttonClick: true,
  },
  reducers: {
    changeState: (dataSet, action) => {
      const { state } = action.payload;
      return { ...dataSet, buttonClick: state };
    },
  },
};

export default testStore;
export const STATE_CHANGED = "testStore/changeState";
