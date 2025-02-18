import { API } from "../config/baseApi";

type DataFromFetchType = {
  success: boolean;
  message: string;
  status: number;
  content: any;
  error?: { message?: string };
};

const timeoutDuration = 50000; // Timeout duration in milliseconds

const createFetchRequest = (url: string, method: string) => {
  const controller = new AbortController();
  const { signal } = controller;

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeoutDuration);

  const headers: HeadersInit = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  const request: RequestInit = {
    method,
    headers,
    signal,
  };

  return { url, request, timeoutId };
};

const handleFetchError = (error: any): DataFromFetchType => {
  clearTimeout(error.timeoutId);

  if (error.name === "AbortError") {
    return {
      success: false,
      message: "Request timed out",
      status: 500,
      content: {},
    };
  } else {
    console.log(error);
    return {
      success: false,
      message: "Problème de connexion !",
      status: 500,
      content: {},
    };
  }
};

export const getPizzaCatalogue = (country :any): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Pizza/Food?country=${country}`,
    "GET"
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);

      return response.json();
    })
    .catch(handleFetchError);
};

export const getPizzaBySize = (
  name: string,
  size: string,
  country : any
): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Pizza/${name}/${size}?country=${country}`,
    "GET"
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const getPizzasByName = (name: string , country : any): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/Pizzasbyname/${name}?country=${country}`,
    "GET"
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const getVersionTopping = (): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/photos-topping/version`,
    "GET"
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};
export const getPizzasPhotosUrls = (country : any): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/photos/urls?country=${country}`,
    "GET"
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const getVersionCatalogue = (): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/photos/version`,
    "GET"
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);
      return response.json();
    })
    .catch(handleFetchError);
};

export const getCatalogueTypes = (): Promise<DataFromFetchType> => {
  const { url, request, timeoutId } = createFetchRequest(
    `${API}/pizza/types`,
    "GET"
  );

  return fetch(url, request)
    .then((response: Response) => {
      clearTimeout(timeoutId);

      return response.json();
    })
    .catch(handleFetchError);
};