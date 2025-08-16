import React from 'react';
import { purchases } from '../utils/dummydata';
import { Table } from 'antd';

export default function Purchase() {
  const columns = [
    { title: 'PO #', dataIndex: 'poNumber', key: 'poNumber' },
    { title: 'Supplier', dataIndex: 'supplier', key: 'supplier' },
    { title: 'Date', dataIndex: 'date', key: 'date' },
    { title: 'Status', dataIndex: 'status', key: 'status' },
    { title: 'Total Amount', dataIndex: 'totalAmount', key: 'totalAmount' },
  ];

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h1 className="text-xl font-semibold mb-4">Purchase Orders</h1>
      <Table
        columns={columns}
        dataSource={purchases}
        rowKey="poNumber"
        pagination={{ pageSize: 5 }}
      />
    </div>
  );
}
