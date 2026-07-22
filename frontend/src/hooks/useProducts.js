import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { getProducts } from '../api/productApi';

export const useProducts = ({ page, limit, search, categories }) => {
  return useQuery({
    queryKey: ['products', { page, limit, search, categories }],
    queryFn: () => getProducts({ page, limit, search, categories }),
    placeholderData: keepPreviousData, // Keeps previous page data while loading new pages
    staleTime: 5000,                  // 5 seconds cache fresh time
  });
};
