import React from 'react'
import { Outlet, Link, useMatches } from 'react-router-dom';
import Navbar from '../Components/Navbar';



const MainLayout = () => {
    const matches = useMatches();
    const current = matches[matches.length - 1];
    const showFooter = current?.handle?.showFooter ?? true;
  return (
    <>
      <Navbar/>
          <Outlet />
          {showFooter && "footer"}
      
    </>
  )
}

export default MainLayout