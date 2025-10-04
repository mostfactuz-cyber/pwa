import axios from "axios";
import Cookies from "js-cookie";

const API_URL = import.meta.env.VITE_API_URL;

export const COOKIES = {
  TOKEN: "token",
  REFRESHTOKEN: "refresh-token",
};

export const http = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

async function refreshAccessToken(refreshToken: string) {
  try {
    const { data } = await axios<{
      token: string;
      expiration_date: string;
    }>(`${API_URL}/auth/refresh`, {
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    });

    const accessToken = data.token;

    Cookies.set(COOKIES.TOKEN, accessToken);

    return accessToken;
  } catch (error) {
    const err = error;
    throw err;
  }
}

http.interceptors.request.use(
  (config) => {
    const accessToken = Cookies.get(COOKIES.TOKEN);

    if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

http.interceptors.response.use(
  (config) => config,
  async (error) => {
    if (error.response) {
      const originalRequest = error.config;

      if (error.response.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          const refreshToken = Cookies.get(COOKIES.REFRESHTOKEN);

          if (!refreshToken) {
            return Promise.reject(error.response.data);
          }

          const newAccessToken = await refreshAccessToken(refreshToken);

          http.defaults.headers.Authorization = `Bearer ${newAccessToken}`;
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

          return http(originalRequest);
        } catch (refreshError) {
          Cookies.remove(COOKIES.TOKEN);
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error.response.data);
    }

    return Promise.reject({
      message: error.message,
      status: error.status,
    });
  }
);
