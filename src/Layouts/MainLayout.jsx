import React from 'react'
import { Outlet, Link, useMatches } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';



const MainLayout = () => {
    const matches = useMatches();
    const current = matches[matches.length - 1];
    const showFooter = current?.handle?.showFooter ?? true;
  return (
    <>
      <Navbar/>
          <Outlet />
          
          {showFooter && <Footer/>}
    
      
    </>
  )
}

export default MainLayout