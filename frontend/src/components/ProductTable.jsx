import React from 'react';
import { Table, Button, Tag, Popconfirm, message } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteProduct } from '../api/productApi';

const categoryColors = {
  Electronics: 'blue',
  Fashion: 'magenta',
  Sports: 'green',
  Books: 'orange',
  Furniture: 'cyan',
  Home: 'gold',
  Gaming: 'purple',
};

const ProductTable = ({ products, loading }) => {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    // Optimistic UI updates
    onMutate: async (id) => {
      // Cancel outgoing fetches to prevent overwriting our optimistic update
      await queryClient.cancelQueries({ queryKey: ['products'] });

      // Save previous state for rollback
      const previousProducts = queryClient.getQueryData(['products']);

      // Optimistically update the list by removing the deleted product
      if (previousProducts) {
        queryClient.setQueryData(['products'], {
          ...previousProducts,
          data: previousProducts.data.filter((prod) => prod._id !== id),
          pagination: {
            ...previousProducts.pagination,
            total: previousProducts.pagination.total - 1,
          },
        });
      }

      return { previousProducts };
    },
    onError: (err, id, context) => {
      // Rollback on error
      if (context?.previousProducts) {
        queryClient.setQueryData(['products'], context.previousProducts);
      }
      message.error(err.response?.data?.meta?.message || err.response?.data?.message || 'Failed to delete product');
    },
    onSuccess: () => {
      message.success('Product deleted successfully');
    },
    onSettled: () => {
      // Invalidate queries to fetch clean state
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <strong style={{ color: '#818cf8' }}>{text}</strong>,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
      render: (text) => text || <span style={{ color: '#4b5563', fontStyle: 'italic' }}>No description</span>,
    },
    {
      title: 'Categories',
      dataIndex: 'categories',
      key: 'categories',
      render: (categories) => (
        <>
          {(categories || []).map((cat) => (
            <Tag color={categoryColors[cat.name] || 'geekblue'} key={cat._id} style={{ marginRight: 4, marginBottom: 4 }}>
              {cat.name}
            </Tag>
          ))}
        </>
      ),
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
      render: (qty) => (
        <span style={{ color: qty === 0 ? '#f87171' : 'inherit', fontWeight: qty === 0 ? '600' : 'normal' }}>
          {qty} {qty === 0 ? '(Out of Stock)' : ''}
        </span>
      ),
    },
    {
      title: 'Added On',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => new Date(date).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Popconfirm
          title="Delete product"
          description="Are you sure you want to delete this product?"
          onConfirm={() => deleteMutation.mutate(record._id)}
          okText="Yes"
          cancelText="No"
          okButtonProps={{ danger: true }}
        >
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            loading={deleteMutation.isPending && deleteMutation.variables === record._id}
          />
        </Popconfirm>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={products}
      rowKey="_id"
      pagination={false}
      loading={loading}
      className="fade-in"
      scroll={{ x: 'max-content' }}
    />
  );
};

export default ProductTable;
