import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Modal, Form, Input, InputNumber, Select, Button, message } from 'antd';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createProduct } from '../api/productApi';

const productSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name must be 100 characters or less'),
  description: z.string().trim().max(500, 'Description must be 500 characters or less').optional().default(''),
  quantity: z
    .number({ invalid_type_error: 'Quantity is required' })
    .int('Quantity must be an integer')
    .nonnegative('Quantity must be a positive number or zero'),
  categories: z.array(z.string()).min(1, 'Please select at least one category'),
});

const ProductForm = ({ visible, onClose, categories }) => {
  const queryClient = useQueryClient();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      description: '',
      quantity: 0,
      categories: [],
    },
  });

  // Reset form fields when modal is opened or closed
  useEffect(() => {
    if (visible) {
      reset({
        name: '',
        description: '',
        quantity: 0,
        categories: [],
      });
    }
  }, [visible, reset]);

  const mutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      message.success('Product created successfully');
      queryClient.invalidateQueries({ queryKey: ['products'] });
      onClose();
    },
    onError: (error) => {
      const errorMsg = error.response?.data?.meta?.message || error.response?.data?.message || 'Failed to create product';
      message.error(errorMsg);
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  const categoryOptions = categories.map((cat) => ({
    label: cat.name,
    value: cat._id,
  }));

  return (
    <Modal
      title="Add New Product"
      open={visible}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
        {/* Name */}
        <Form.Item
          label="Product Name"
          validateStatus={errors.name ? 'error' : ''}
          help={errors.name?.message}
          required
        >
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Input {...field} placeholder="Enter unique product name" />
            )}
          />
        </Form.Item>

        {/* Description */}
        <Form.Item
          label="Description"
          validateStatus={errors.description ? 'error' : ''}
          help={errors.description?.message}
        >
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <Input.TextArea
                {...field}
                rows={3}
                placeholder="Enter product description"
              />
            )}
          />
        </Form.Item>

        {/* Quantity */}
        <Form.Item
          label="Quantity"
          validateStatus={errors.quantity ? 'error' : ''}
          help={errors.quantity?.message}
          required
        >
          <Controller
            name="quantity"
            control={control}
            render={({ field }) => (
              <InputNumber
                {...field}
                min={0}
                style={{ width: '100%' }}
                placeholder="Enter stock quantity"
              />
            )}
          />
        </Form.Item>

        {/* Categories */}
        <Form.Item
          label="Categories"
          validateStatus={errors.categories ? 'error' : ''}
          help={errors.categories?.message}
          required
        >
          <Controller
            name="categories"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                mode="multiple"
                placeholder="Select categories"
                options={categoryOptions}
              />
            )}
          />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0, textAlign: 'right', marginTop: 24 }}>
          <Button onClick={onClose} style={{ marginRight: 8 }}>
            Cancel
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={mutation.isPending}
          >
            Create Product
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ProductForm;
