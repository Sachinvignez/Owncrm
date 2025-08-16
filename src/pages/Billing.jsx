import React from 'react'
import { Table, Button } from 'antd'
import { invoices } from '../utils/dummydata'

export default function Billing(){
  const columns = [
    { title: 'Invoice #', dataIndex: 'number' },
    { title: 'Date', dataIndex: 'date' },
    { title: 'Customer', dataIndex: 'customer' },
    { title: 'Total', dataIndex: 'total', render: v => `₹ ${v}` },
    { title: 'Action', key: 'action', render: (_,rec)=> <Button onClick={()=>window.print()}>Print</Button> }
  ]

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Billing & Invoices</h2>
      <Table dataSource={invoices} columns={columns} rowKey="id"/>
    </div>
  )
}