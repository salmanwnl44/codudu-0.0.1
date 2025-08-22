import React from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import Header from './components/header'
import Footer from './components/footer'

const Layout = () => {
  return (
    <div>
      <Header />
      <Toaster richColors position="top-right" closeButton />
      <Outlet />
      <Footer />
    </div>
  )
}

export default Layout