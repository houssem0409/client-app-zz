const addressSlice = {
    initialState: {
        address : {
            name: "",
            isSelected: true,
            latitude: 35.55,
            longtitude: 10.11,
            id: ""
          }
    },
    reducers: {
      setAddress: (dataSet, action) => {

        return { ...dataSet, address: action.payload.selected };
      },
      
    },
  };
  
  export default addressSlice;
  