import { API } from "../config/baseApi";

type DataFromFetchType = {
  success: boolean;
  message: string;
  status: number;
  content: any;
};

export const getAllIngrediant = (country): Promise<DataFromFetchType> => {
  const abortController = new AbortController();
  const signal = abortController.signal;

  const timeoutId = setTimeout(() => {
    abortController.abort();
  }, 50000); // Abort after 15 seconds

  const fetchPromise = fetch(`${API}/Alltoppings?country=${country}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    signal,
  })
    .then((response: Response) => {
      clearTimeout(timeoutId); // Clear the timeout since the request was successful
      return response.json();
    })
    .catch((error: Error) => {
      clearTimeout(timeoutId); // Clear the timeout in case of error
      if (error.name === "AbortError") {
        // Request was aborted
        throw new Error("Request timed out");
      } else {
        console.log(error);
        return {
          success: false,
          message: "problème de connexion ! ",
          status: 500,
          content: {},
        };
      }
    });

  return fetchPromise;
};
export const getListIngrediant = (
  type: string,
  country: any
): Promise<DataFromFetchType> => {
  const abortController = new AbortController();
  const signal = abortController.signal;

  const timeoutId = setTimeout(() => {
    abortController.abort();
  }, 50000); // Abort after 15 seconds

  const fetchPromise = fetch(`${API}/toppings/${type}?country=${country}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    signal,
  })
    .then((response: Response) => {
      clearTimeout(timeoutId); // Clear the timeout since the request was successful
      return response.json();
    })
    .catch((error: Error) => {
      clearTimeout(timeoutId); // Clear the timeout in case of error
      if (error.name === "AbortError") {
        // Request was aborted
        throw new Error("Request timed out");
      } else {
        console.log(error);
        return {
          success: false,
          message: "problème de connexion ! ",
          status: 500,
          content: {},
        };
      }
    });

  return fetchPromise;
};

export const getIngredientIconImages = (
  toppingName: string,
  country: any
): Promise<DataFromFetchType> => {
  const abortController = new AbortController();
  const signal = abortController.signal;

  const timeoutId = setTimeout(() => {
    abortController.abort();
  }, 50000); // Abort after 15 seconds

  const fetchPromise = fetch(
    `${API}/photos-topping?Topping=${toppingName}&country=${country}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      signal,
    }
  )
    .then((response: Response) => {
      clearTimeout(timeoutId); // Clear the timeout since the request was successful
      return response.json();
    })
    .catch((error: Error) => {
      clearTimeout(timeoutId); // Clear the timeout in case of error
      if (error.name === "AbortError") {
        // Request was aborted
        throw new Error("Request timed out");
      } else {
        console.log(error);
        return {
          success: false,
          message: "problème de connexion ! ",
          status: 500,
          content: {},
        };
      }
    });

  return fetchPromise;
};

export const getAllIngredientsUrls = (
  country: any
): Promise<DataFromFetchType> => {
  const abortController = new AbortController();
  const signal = abortController.signal;

  const timeoutId = setTimeout(() => {
    abortController.abort();
  }, 50000); // Abort after 15 seconds

  const fetchPromise = fetch(`${API}/photos-topping/urls?country=${country}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    signal,
  })
    .then((response: Response) => {
      clearTimeout(timeoutId); // Clear the timeout since the request was successful

      return response.json();
    })
    .catch((error: Error) => {
      clearTimeout(timeoutId); // Clear the timeout in case of error
      if (error.name === "AbortError") {
        // Request was aborted
        throw new Error("Request timed out");
      } else {
        console.log(error);
        return {
          success: false,
          message: "problème de connexion ! ",
          status: 500,
          content: {},
        };
      }
    });

  return fetchPromise;
};
