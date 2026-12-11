import axios, { AxiosInstance, AxiosResponse } from "axios";

const defaultHeader = {
  headers: {
    "Content-Type": "application/json",
  },
};

const axiosInstance: AxiosInstance = axios.create({
  // Same-origin path, forwarded to the backend by a rewrite in next.config.mjs.
  baseURL: "/backend-api",
  // 90 seconds: enough for the backend to wake up, then fail with an error.
  timeout: 90000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getCookie("wagagaiToken");
    if (token) {
      config.headers.Authorization = `${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

interface ApiResponse<T> {
  data: T;
  message: string;
  success: number;
}
export const api = {
  // GET request
  get: async <T>(
    endpoint: string,
    params?: Record<string, any>
  ): Promise<ApiResponse<T>> => {
    const response: AxiosResponse<ApiResponse<T>> = await axiosInstance.get(
      endpoint,
      { params }
    );
    return response.data;
  },

  // POST request
  post: async <T>(
    endpoint: string,
    data?: any,
    contentType?: string
  ): Promise<ApiResponse<T>> => {
    const headers = contentType
      ? { headers: { "Content-Type": contentType } }
      : defaultHeader;
    const response: AxiosResponse<ApiResponse<T>> = await axiosInstance.post(
      endpoint,
      data,
      headers
    );
    return response.data;
  },

  // PUT request
  put: async <T>(
    endpoint: string,
    putData: any,
    contentType?: string
  ): Promise<ApiResponse<T>> => {
    const headers = contentType
      ? { headers: { "Content-Type": contentType } }
      : defaultHeader;
    const response: AxiosResponse<ApiResponse<T>> = await axiosInstance.put(
      endpoint,
      putData,
      headers
    );
    return response.data;
  },

  // PATCH request
  patch: async <T>(
    endpoint: string,
    patchData: any,
    contentType?: string
  ): Promise<ApiResponse<T>> => {
    const headers = contentType
      ? { headers: { "Content-Type": contentType } }
      : defaultHeader;
    const response: AxiosResponse<ApiResponse<T>> = await axiosInstance.patch(
      endpoint,
      patchData,
      headers
    );
    return response.data;
  },

  // DELETE request
  delete: async (endpoint: string): Promise<void> => {
    const response: any = await axiosInstance.delete(endpoint);
    return response.data;
  },
};

function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift() || null;
  return null;
}
