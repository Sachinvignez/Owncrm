import React from 'react'
import { Layout, Menu, Avatar, Dropdown } from 'antd'
import { PieChartOutlined, DatabaseOutlined, FileTextOutlined, ShoppingCartOutlined, DollarOutlined } from '@ant-design/icons'
import { Link, useLocation } from 'react-router-dom'

const { Header, Sider, Content } = Layout

export default function MainLayout({ children }){
  const location = useLocation()
  const selectedKey = (() => {
    if(location.pathname === '/') return '1'
    if(location.pathname.startsWith('/inventory')) return '2'
    if(location.pathname.startsWith('/billing')) return '3'
    if(location.pathname.startsWith('/purchase')) return '4'
    if(location.pathname.startsWith('/sales')) return '5'
    if(location.pathname.startsWith('/accounting')) return '6'
    return '1'
  })()

  const menu = (
    <Menu>
      <Menu.Item key="profile">Profile</Menu.Item>
      <Menu.Item key="logout">Logout</Menu.Item>
    </Menu>
  )

  return (
    <Layout className="min-h-screen">
      <Sider breakpoint="lg" collapsedWidth="0" className="!bg-gray-800">
        <div className="text-white text-center py-4 font-bold text-xl">Wholesale</div>
        <Menu theme="dark" mode="inline" selectedKeys={[selectedKey]}>
          <Menu.Item key="1" icon={<PieChartOutlined/>}><Link to="/">Dashboard</Link></Menu.Item>
          <Menu.Item key="2" icon={<DatabaseOutlined/>}><Link to="/inventory">Inventory</Link></Menu.Item>
          <Menu.Item key="3" icon={<FileTextOutlined/>}><Link to="/billing">Billing</Link></Menu.Item>
          <Menu.Item key="4" icon={<ShoppingCartOutlined/>}><Link to="/purchase">Purchase</Link></Menu.Item>
          <Menu.Item key="5" icon={<ShoppingCartOutlined/>}><Link to="/sales">Sales</Link></Menu.Item>
          <Menu.Item key="6" icon={<DollarOutlined/>}><Link to="/accounting">Accounting</Link></Menu.Item>
        </Menu>
      </Sider>

      <Layout>
        <Header className="bg-white shadow px-4 flex justify-between items-center">
          <div className="font-semibold">Wholesale Management</div>
          <div className="flex items-center gap-4">
            <div className="hidden md:block text-sm text-gray-600">Admin</div>
            <Dropdown overlay={menu} placement="bottomRight">
              <div className="cursor-pointer"><Avatar>AD</Avatar></div>
            </Dropdown>
          </div>
        </Header>

        <Content className="m-4">
          <div className="bg-white p-4 rounded shadow min-h-[70vh]">
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}