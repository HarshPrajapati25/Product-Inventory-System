import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider, theme } from 'antd';
import ProductList from './pages/ProductList';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Prevents window focus refetches
      retry: 1,                    // Retry once on failure
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider
        theme={{
          algorithm: theme.darkAlgorithm,
          token: {
            colorPrimary: '#6366f1',
            borderRadius: 8,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          },
        }}
      >
        <ProductList />
      </ConfigProvider>
    </QueryClientProvider>
  );
}

export default App;
