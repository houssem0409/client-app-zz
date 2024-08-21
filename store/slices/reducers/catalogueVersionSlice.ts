
const catalogueVersionSlice = {
    initialState: {
      version: 0,
    },
    reducers: {
      setVersion: (dataSet, action) => {
        return { ...dataSet, version: action.payload.version };
      },
    },
  };
  
  export default catalogueVersionSlice;
  