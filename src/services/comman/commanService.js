import { api } from "./instance";

const getAuthHeader = () => {
  const authData = JSON.parse(localStorage.getItem("fluxrecon-auth"));
  const token = authData?.state?.token;
  return token ? { Authorization: `Bearer ${token}` } : {}; 

};

const withConfig = (config = {}) => {
  return {
    ...config,
    headers: {
      ...getAuthHeader(),
      ...config.headers,
    },
  };
};
const baseUrl = "http://localhost:8081/";
// CREATE
export const createComman = (url, data, config) => {
  return api.post( `${baseUrl}${url}`, data, withConfig(config));
};

// READ
export const getComman = (url, config) => {
  // return api.get(url, withConfig(config));
   return api.get(`${baseUrl}${url}`, withConfig(config));
};

// UPDATE
export const updateComman = (url, data, config) => {
  return api.put(`${baseUrl}${url}`, data, withConfig(config));
};

// DELETE
export const deleteComman = (url, config) => {
  return api.delete(url, withConfig(config));
};