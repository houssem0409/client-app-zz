import * as SecureStore from "expo-secure-store";

async function getFromSecureStorage(key: string): Promise<string> {
  try {
    let result = await SecureStore.getItemAsync(key);
    if (result) {
      return result;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error in getFromSecureStorage : ", error.message);
  }
}

export default getFromSecureStorage;
