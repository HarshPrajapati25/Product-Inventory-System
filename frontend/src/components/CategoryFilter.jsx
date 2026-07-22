import React from 'react';
import { Select } from 'antd';

const CategoryFilter = ({ categories, selected, onChange, loading }) => {
  const options = categories.map((cat) => ({
    label: cat.name,
    value: cat._id,
  }));

  return (
    <Select
      mode="multiple"
      allowClear
      style={{ width: '100%', minWidth: '240px' }}
      placeholder="Filter by categories"
      value={selected}
      onChange={onChange}
      options={options}
      loading={loading}
      maxTagCount="responsive"
    />
  );
};

export default CategoryFilter;
