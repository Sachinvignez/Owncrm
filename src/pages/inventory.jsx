import React, { useState } from 'react'
import { Table, Button, Modal, Form, Input, Select, InputNumber, Space } from 'antd'
import { useInventoryStore } from '../store/inventorystore'
import { PlusOutlined } from '@ant-design/icons'
import { v4 as uuidv4 } from 'uuid'

const sizes = ['S','M','L','XL','XXL']

export default function Inventory(){
  const products = useInventoryStore(s=>s.products)
  const addProduct = useInventoryStore(s=>s.addProduct)
  const updateProduct = useInventoryStore(s=>s.updateProduct)
  const deleteProduct = useInventoryStore(s=>s.deleteProduct)

  const [open, setOpen] = useState(false)
  const [form] = Form.useForm()

  const columns = [
    { title: 'SKU', dataIndex: 'sku', key: 'sku' },
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Total Qty', key: 'total', render: (_,rec)=> rec.variations.reduce((s,v)=>s+v.qty,0) },
    { title: 'Price', dataIndex: 'price', key: 'price', render: v => `₹ ${v}` },
    { title: 'Actions', key: 'actions', render: (_,rec)=> (
        <Space>
          <Button size="small" onClick={()=>{
            form.setFieldsValue({ ...rec, variationSize:'', variationQty:0 })
            setOpen(true)
          }}>Edit</Button>
          <Button size="small" danger onClick={()=>deleteProduct(rec.id)}>Delete</Button>
        </Space>
    ) }
  ]

  const onCreate = (values) => {
    const newProd = {
      id: uuidv4(),
      sku: values.sku || `SKU-${Math.floor(Math.random()*10000)}`,
      name: values.name,
      price: values.price,
      variations: sizes.map(s=>({size:s,qty:0})).map(v=> v.size===values.size?{...v,qty:values.qty}:v)
    }
    addProduct(newProd)
    setOpen(false)
    form.resetFields()
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Inventory Management</h2>
        <Button type="primary" icon={<PlusOutlined/>} onClick={()=>{form.resetFields(); setOpen(true)}}>Add Product</Button>
      </div>

      <Table dataSource={products} columns={columns} rowKey="id" />

      <Modal title="Add / Edit Product" open={open} onCancel={()=>setOpen(false)} onOk={()=>form.submit()}>
        <Form form={form} layout="vertical" onFinish={onCreate}>
          <Form.Item name="name" label="Product Name" rules={[{required:true}]}>
            <Input />
          </Form.Item>
          <Form.Item name="sku" label="SKU">
            <Input />
          </Form.Item>
          <Form.Item name="price" label="Price (INR)" rules={[{required:true}]}>
            <InputNumber className="w-full" min={0} />
          </Form.Item>
          <div className="grid grid-cols-2 gap-2">
            <Form.Item name="size" label="Initial Size" rules={[{required:true}]}>
              <Select>
                {sizes.map(s=> <Select.Option key={s} value={s}>{s}</Select.Option>)}
              </Select>
            </Form.Item>
            <Form.Item name="qty" label="Quantity" rules={[{required:true}]}>
              <InputNumber className="w-full" min={0} />
            </Form.Item>
          </div>
        </Form>
      </Modal>
    </div>
  )
}