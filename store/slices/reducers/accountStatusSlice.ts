const accountStatusSlice = {
    initialState: {
        status : ""
    },
    reducers: {
      setStatus: (dataSet, action) => {

        return { ...dataSet, status: action.payload.status };
      },
      
    },
  };
  
  export default accountStatusSlice;
  