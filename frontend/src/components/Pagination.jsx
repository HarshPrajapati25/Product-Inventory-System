import React from 'react';
import { Pagination as AntdPagination } from 'antd';

const Pagination = ({ current, total, pageSize, onChange }) => {
  return (
    <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
      <AntdPagination
        current={current}
        total={total}
        pageSize={pageSize}
        onChange={onChange}
        showSizeChanger={false}
      />
    </div>
  );
};

export default Pagination;
