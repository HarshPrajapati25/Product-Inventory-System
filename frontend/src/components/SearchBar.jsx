import React, { useState, useEffect } from 'react';
import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const SearchBar = ({ value, onChange, placeholder = 'Search by product name...' }) => {
  const [localVal, setLocalVal] = useState(value);

  useEffect(() => {
    setLocalVal(value);
  }, [value]);

  useEffect(() => {
    const handler = setTimeout(() => {
      onChange(localVal);
    }, 400); // Debounce delay 400ms

    return () => {
      clearTimeout(handler);
    };
  }, [localVal, onChange]);

  return (
    <Input
      prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
      placeholder={placeholder}
      value={localVal}
      onChange={(e) => setLocalVal(e.target.value)}
      style={{ width: '100%', md: '280px' }}
      allowClear
    />
  );
};

export default SearchBar;
