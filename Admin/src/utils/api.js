import axiosInstance from "./axiosInstance";

/* ================================
   🔹 AUTH APIs
================================ */
export const loginAdmin = (data) => axiosInstance.post("/admin-routes/login", data);
export const signupAdmin = (data) => axiosInstance.post("/admin-routes/signup", data);
export const logoutAdmin = (userId) =>
  axiosInstance.post("/admin-routes/logout", { userId });


/* ================================
   🔹 PRODUCT APIs
================================ */
export const createProduct = (data) => axiosInstance.post("/products/create", data);
export const updateProduct = (id, data) => axiosInstance.put(`/products/${id}`, data);
export const deleteProduct = (id) => axiosInstance.delete(`/products/${id}`);
export const getAllProducts = () => axiosInstance.get("/products");
export const getProductById = (id) => axiosInstance.get(`/products/${id}`);
export const addProductSynonyms = (data) => axiosInstance.post("/products/synonym", data);
export const addProductImage = (data) => axiosInstance.post("/products/image", data);