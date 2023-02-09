import deleteFromSecureStorage from "../deleteFromSecureStorage";
import * as SecureStore from "expo-secure-store";

jest.mock("expo-secure-store", () => ({
  deleteItemAsync: jest.fn(),
}));

describe("deleteFromSecureStorage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should call deleteItemAsync with correct arguments", async () => {
    await deleteFromSecureStorage("key");
    expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith("key");
  });

  it("should handle error when deleteItemAsync fails", async () => {
    const error = new Error("deleteItemAsync failed");
    (
      SecureStore.deleteItemAsync as jest.MockedFunction<
        typeof SecureStore.deleteItemAsync
      >
    ).mockRejectedValue(error);
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    await deleteFromSecureStorage("key");

    expect(consoleSpy).toHaveBeenCalledWith(
      "Error in deleteFromSecureStorage : ",
      error.message
    );
    consoleSpy.mockRestore();
  });
});
