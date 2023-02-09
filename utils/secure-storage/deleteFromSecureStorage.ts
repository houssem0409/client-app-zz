import * as SecureStore from "expo-secure-store";

async function deleteFromSecureStorage(key: string): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch (error) {
    console.error("Error in deleteFromSecureStorage : ", error.message);
  }
}

export default deleteFromSecureStorage;
