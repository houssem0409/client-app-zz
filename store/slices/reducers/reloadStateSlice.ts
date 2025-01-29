const reloadStateSlice = {
    initialState: {
      reload : false
    },
    reducers: {
      setReload: (dataSet, action) => {
        return { ...dataSet, reload: true };
      },
      unsetReload: (dataSet, action) => {
        return { ...dataSet, reload: false };
      },
    },
  };
  
  export default reloadStateSlice;
  