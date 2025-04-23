import React from 'react';

const Hero = () => {
    return (
       <div className='border-[3px] border-white rounded-lg p-6 md:p-12 lg:p-16 w-11/12 mx-auto' style={{
        background: 'linear-gradient(180deg, rgba(255, 255, 255, 0), rgb(255, 255, 255) 100%)' }}>
         <div className='text-center space-y-4 md:space-y-6 lg:space-y-8'>
         <h1 className='text-3xl font-bold md:w-3/5 mx-auto'>Dependable Care, Backed by Trusted  Professionals.</h1>
        <p className='text-base text-gray-600 md:w-4/5 mx-auto'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
        <form className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 md:px-24">
            <input type="text" placeholder='Search any doctor...'  className="flex-grow px-4 py-3 text-basetext-gray-600 bg-white border border-gray-300 rounded-full  placeholder-gray-400 focus:outline-none focus:ring-2"/>

            <input type="submit" value="Search" className='inline-flex items-center justify-center px-6 md:px-8 py-3 text-base font-bold leading-6 text-white bg-indigo-600 border border-transparent rounded-full hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 cursor-pointer'/>
        </form>
         <div className='flex w-full flex-col md:flex-row gap-4'>
             <img className='md:w-1/2 h-[350px] rounded-2xl object-cover' src="https://i.ibb.co.com/wrzhWBZf/bg-img1.jpg" alt="bannar image" />
             <img className='md:w-1/2 h-[350px] rounded-2xl object-cover' src="https://i.ibb.co.com/TxnCgWLF/bg-img2.jpg" alt="bannar image" />
         </div>
         </div>
       </div>
    );
};

export default Hero;