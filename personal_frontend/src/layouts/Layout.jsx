import React from 'react'
import { Outlet } from 'react-router'
import MainNav from '../components/MainNav'

function Layout() {
  return (
    <div className='h-full'>
      <MainNav/>
      <div className='pt-20'>
      <Outlet />
      </div>
    </div>
  )
}

export default Layout