const completedProfileSlice = {
    initialState: {
      completed : false
    },
    reducers: {
      setCompleted: (dataSet, action) => {
        return { ...dataSet, completed: true };
      },
      unsetCompleted: (dataSet, action) => {
        return { ...dataSet, completed: false };
      },
    },
  };
  
  export default completedProfileSlice;
  