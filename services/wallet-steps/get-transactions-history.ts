import { TFunction } from "i18next";
import { Store } from "redux";
import { postRequest } from "../../utils/axios";
import getFromSecureStorage from "../../utils/secure-storage/getFromSecureStorage";
import { getInjectedStore } from "../../store/storeInterceptor";

type Args = {
  t: TFunction;
  page: number;
  callback: (data: any) => void;
};

type DataFromAxiosType = {
  data: {
    success: boolean;
    message: string;
    status: number;
    content: Record<string, any>;
  };
};
type RequestBody = {
  publicKey: string;
  page: number;
};

async function getTransactionsHistory(args: Args): Promise<void> {
  try {
    getInjectedStore()?.dispatch({
      type: "loadingSlice/setLoading",
    });

    const publicKeyFromSecureStorage = await getFromSecureStorage("publicKey");
    const tokenFromSecureStorage = await getFromSecureStorage("token");

    if (
      !publicKeyFromSecureStorage &&
      !publicKeyFromSecureStorage.length &&
      !tokenFromSecureStorage &&
      !tokenFromSecureStorage.length
    ) {
      return;
    }

    const body: RequestBody = {
      publicKey: publicKeyFromSecureStorage,
      page: args.page,
    };

    const { data }: DataFromAxiosType = await postRequest(
      `/wallet/Alltransactions`,
      body,
      {
        headers: {
          Authorization: `Bearer ${tokenFromSecureStorage}`,
        },
      }
    );

    if (!data?.success) {
      throw new Error("Error while getting transaction history");
    }
    if (args.page === 1) {
      args.callback([...(data.content.transactions ?? [])]);
    } else {
      args.callback((oldData) => [
        ...(oldData ?? []),
        ...(data.content.transactions ?? []),
      ]);
    }

    getInjectedStore()?.dispatch({
      type: "loadingSlice/unsetLoading",
    });
  } catch (error) {
    getInjectedStore()?.dispatch({
      type: "loadingSlice/unsetLoading",
    });

    console.error("Error in getTransactionsHistory function : ", error.message);

    global?.toast?.hideAll();

    global?.toast?.show(args.t("Connection Error"), {
      type: "notification",
      data: {
        type: "error",
        description: args.t("Check internet or try again later."),
        showCurrencyNextToTitle: false,
      },
    });
  }
}

export default getTransactionsHistory;
