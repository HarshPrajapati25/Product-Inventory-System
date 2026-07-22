import axios from 'axios';

const api = axios.create({
  baseURL: '', // Empty base URL to utilize Vite dev server proxy
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getCategories = async () => {
  const response = await api.get('/api/categories');
  return response.data.data;
};

export const getProducts = async ({ page = 1, limit = 10, search = '', categories = '' }) => {
  const response = await api.get('/api/products', {
    params: {
      page,
      limit,
      search: search || undefined,
      categories: categories || undefined,
    },
  });
  return response.data; // Contains products array, pagination metadata
};

export const createProduct = async (productData) => {
  const response = await api.post('/api/products', productData);
  return response.data.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(`/api/products/${id}`);
  return response.data;
};

export default api;
