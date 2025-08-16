import React from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/mainlayout'
// import Dashboard from './pages/Dashboard'
import Inventory from './pages/inventory'
import Billing from './pages/Billing'
import Purchase from './pages/purchase'
// import Sales from './pages/Sales'
// import Accounting from './pages/Accounting'

export default function App(){
  return (
    <MainLayout>
      <Routes>
        {/* <Route path="/" element={<Dashboard/>} /> */}
        <Route path="/inventory" element={<Inventory/>} />
        <Route path="/billing" element={<Billing/>} />
        <Route path="/purchase" element={<Purchase/>} />
        {/* <Route path="/sales" element={<Sales/>} /> */}
        {/* <Route path="/accounting" element={<Accounting/>} /> */}
      </Routes>
    </MainLayout>
  )
}
