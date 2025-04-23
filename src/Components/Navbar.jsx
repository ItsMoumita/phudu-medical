import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className="navbar  w-10/12 mx-auto px-4 py-2 md:py-4 md:mb-4">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                <li>
                <NavLink to="/" className={({ isActive }) => isActive ? 'text-indigo-600 font-bold' : 'text-black'}>Home</NavLink>
            </li>
            <li>
                <NavLink to="/bookings" className={({ isActive }) => isActive ? 'text-indigo-600 font-bold' : 'text-black'}>My-Bookings</NavLink>
            </li>
            <li>
                <NavLink to="/blogs" className={({ isActive }) => isActive ? 'text-indigo-600 font-bold' : 'text-black'}>Blogs</NavLink>
            </li>
            <li>
                <NavLink to="/contact" className={({ isActive }) => isActive ? 'text-indigo-600 font-bold' : 'text-black'}>Contact Us</NavLink>
            </li>
            </ul>
          </div>
          <div className='flex justify-center items-center gap-2'>
            <img className='w-[45.6px] h-[45.6px]' src="https://i.ibb.co.com/pvzmfLKY/logo.png" alt="Logo picture" />
          <Link className="font-bold text-2xl">Phudu</Link>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-lg">
            <li>
                <NavLink to="/" className={({ isActive }) => isActive ? 'text-indigo-600 font-bold' : 'text-black'}>Home</NavLink>
            </li>
            <li>
                <NavLink to="/bookings" className={({ isActive }) => isActive ? 'text-indigo-600 font-bold' : 'text-black'}>My-Bookings</NavLink>
            </li>
            <li>
                <NavLink to="/blogs" className={({ isActive }) => isActive ? 'text-indigo-600 font-bold' : 'text-black'}>Blogs</NavLink>
            </li>
            <li>
                <NavLink to="/contact" className={({ isActive }) => isActive ? 'text-indigo-600 font-bold' : 'text-black'}>Contact Us</NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
        <Link to="" className="inline-flex items-center justify-center  px-6 md:px-8 py-2 text-base font-bold leading-6 text-white bg-indigo-600 border border-transparent rounded-full md:w-auto hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 cursor-pointer">
        Emergency
        </Link>
        </div>
      </div>
    );
};

export default Navbar;