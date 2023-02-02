To add new slice create new file under slices folder (like testStore file ), Object contain initialState and reducers

import your slice in slices/index.js

add your slice name to defaultStoreData in slicesArray

to use middleware use dispatch with the middelware action Name store.dispatch({type: "testStore" });
no persisted slices need to be added in noPersistedSlices in defaultStoreData