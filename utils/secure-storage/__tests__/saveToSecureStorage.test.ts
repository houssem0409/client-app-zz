import saveToSecureStorage from "../saveToSecureStorage";
import * as SecureStore from "expo-secure-store";

jest.mock("expo-secure-store", () => ({
  setItemAsync: jest.fn().mockResolvedValue(undefined),
}));

describe("saveToSecureStorage", () => {
  beforeEach(() => {
    (
      SecureStore.setItemAsync as jest.MockedFunction<
        typeof SecureStore.setItemAsync
      >
    ).mockClear();
  });

  it("should call setItemAsync with correct arguments", async () => {
    await saveToSecureStorage("key", "value");

    expect(SecureStore.setItemAsync).toHaveBeenCalledWith("key", "value");
  });

  it("should handle error when setItemAsync fails", async () => {
    const error = new Error("setItemAsync failed");
    (
      SecureStore.setItemAsync as jest.MockedFunction<
        typeof SecureStore.setItemAsync
      >
    ).mockRejectedValue(error);
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();

    await saveToSecureStorage("key", "value");

    expect(consoleSpy).toHaveBeenCalledWith(
      "Error in saveToSecureStorage : ",
      error.message
    );
    consoleSpy.mockRestore();
  });
});
