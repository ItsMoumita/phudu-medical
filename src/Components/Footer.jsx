import React from 'react';
import { Link,NavLink } from 'react-router';
import { FaTwitter, FaFacebook, FaYoutube, FaLinkedin } from 'react-icons/fa';


const Footer = () => {
    return (
        <footer className="footer footer-horizontal footer-center bg-White text-base-content rounded p-10">
             <div className='flex justify-center items-center gap-2'>
                        <img className='w-[40px] h-[40px]' src="https://i.ibb.co.com/RGzm2j4H/logo.png" alt="Logo picture" />
                      <Link className="font-bold text-2xl">Phudu</Link>
            </div>
  <nav className="grid grid-flow-col gap-4">
         <ul className="grid grid-flow-col gap-6 text-gray-500">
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
  </nav>
  <nav>
  <div className="flex gap-4 text-2xl">
    <Link to="https://twitter.com" target="_blank" rel="noopener noreferrer">
      <FaTwitter className="text-[#1DA1F2] hover:scale-150" />
    </Link>
    <Link to="https://facebook.com" target="_blank" rel="noopener noreferrer">
      <FaFacebook className="text-[#1877F2] hover:scale-150" />
    </Link>
    <Link to="https://youtube.com" target="_blank" rel="noopener noreferrer">
      <FaYoutube className="text-[#FF0000] hover:scale-150" />
    </Link>
    <Link to="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
      <FaLinkedin className="text-[#0077B5] hover:scale-150" />
    </Link>
  </div>
  </nav>
</footer>
    );
};

export default Footer;