// src/utils/dummyData.js

export const products = [
  {
    id: 'p1',
    sku: 'TSH-001',
    name: 'Basic T-Shirt',
    variations: [
      { size: 'S', qty: 50 },
      { size: 'M', qty: 120 },
      { size: 'L', qty: 90 },
      { size: 'XL', qty: 30 },
      { size: 'XXL', qty: 10 }
    ],
    price: 180
  },
  {
    id: 'p2',
    sku: 'HOD-001',
    name: 'Classic Hoodie',
    variations: [
      { size: 'M', qty: 40 },
      { size: 'L', qty: 60 },
      { size: 'XL', qty: 30 },
      { size: 'XXL', qty: 15 }
    ],
    price: 650
  }
];

export const purchases = [
  {
    id: 'po1',
    poNumber: 'PO-001',
    supplier: 'ABC Textiles',
    date: '2025-08-01',
    status: 'Received',
    totalAmount: '$1,200',
    items: [
      { productId: 'p1', size: 'M', qty: 100 }
    ]
  },
  {
    id: 'po2',
    poNumber: 'PO-002',
    supplier: 'XYZ Fabrics',
    date: '2025-08-05',
    status: 'Pending',
    totalAmount: '$850',
    items: [
      { productId: 'p2', size: 'L', qty: 50 }
    ]
  },
  {
    id: 'po3',
    poNumber: 'PO-003',
    supplier: 'LMN Garments',
    date: '2025-08-07',
    status: 'Shipped',
    totalAmount: '$2,400',
    items: [
      { productId: 'p1', size: 'L', qty: 120 }
    ]
  }
];

export const sales = [
  {
    id: 'so1',
    customer: 'Retailer X',
    date: '2025-07-20',
    total: 3600,
    items: [
      { productId: 'p1', size: 'M', qty: 20, price: 180 }
    ]
  }
];

export const invoices = [
  {
    id: 'inv1',
    number: 'INV-1001',
    date: '2025-07-20',
    customer: 'Retailer X',
    total: 3600,
    items: [
      { name: 'Basic T-Shirt', size: 'M', qty: 20, price: 180 }
    ]
  }
];
