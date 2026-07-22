import React, { useState, useEffect } from 'react';
import { Button, message, Alert } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { getCategories } from '../api/productApi';
import { useProducts } from '../hooks/useProducts';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import ProductTable from '../components/ProductTable';
import Pagination from '../components/Pagination';
import ProductForm from '../components/ProductForm';

const LIMIT = 10;

const ProductList = () => {
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [page, setPage] = useState(1);
  const [isFormVisible, setIsFormVisible] = useState(false);

  // Reset pagination to first page when search query or category filters change
  useEffect(() => {
    setPage(1);
  }, [search, selectedCategories]);

  // Fetch categories using React Query
  const { data: categories = [], isLoading: isLoadingCats, error: catError } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  // Convert array of selected categories to comma-separated list for backend API
  const categoryFilterString = selectedCategories.join(',');

  // Fetch products with search, categories filter, and pagination
  const {
    data,
    isLoading: isLoadingProducts,
    error: productError,
  } = useProducts({
    page,
    limit: LIMIT,
    search,
    categories: categoryFilterString,
  });

  useEffect(() => {
    if (catError) {
      message.error('Failed to load categories from database.');
    }
  }, [catError]);

  const products = data?.data || [];
  const total = data?.pagination?.total || 0;

  return (
    <div className="app-container fade-in">
      <div className="app-header">
        <h1 className="app-title">Product Inventory Manager</h1>
        <p className="app-subtitle">Manage, search, and filter your company's product stock instantly.</p>
      </div>

      <div className="glass-panel">
        <div className="filter-bar">
          <div className="filter-left">
            <SearchBar value={search} onChange={setSearch} />
            <CategoryFilter
              categories={categories}
              selected={selectedCategories}
              onChange={setSelectedCategories}
              loading={isLoadingCats}
            />
          </div>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsFormVisible(true)}
            size="large"
            style={{ borderRadius: 8, height: 40 }}
          >
            Add Product
          </Button>
        </div>

        {productError ? (
          <Alert
            message="Connection Error"
            description="Failed to fetch products. Please ensure the backend server and MongoDB are online."
            type="error"
            showIcon
          />
        ) : (
          <>
            <ProductTable products={products} loading={isLoadingProducts} />
            {total > 0 && (
              <Pagination
                current={page}
                total={total}
                pageSize={LIMIT}
                onChange={setPage}
              />
            )}
          </>
        )}
      </div>

      <ProductForm
        visible={isFormVisible}
        onClose={() => setIsFormVisible(false)}
        categories={categories}
      />
    </div>
  );
};

export default ProductList;
