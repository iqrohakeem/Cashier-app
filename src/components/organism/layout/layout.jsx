import React from 'react'
import Sidebar from '../../molecule/sidebar/sidebar'
import { Outlet } from 'react-router-dom'
import style from "./layout.module.css"

function Layout() {
  return (
    <div className= {style.screenlayout}>
        <Sidebar />
        <Outlet />
    </div>
  )
}

export default Layout