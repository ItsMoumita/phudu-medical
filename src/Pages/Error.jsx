import React from 'react';
import { Link } from 'react-router';

const Error = () => {
    return (
        <div className='flex flex-col gap-4 justify-center items-center h-calc(100vh - 46px) mt-8 mb-8'>
        <img className='w-2/3 md:w-[500px] rounded-2xl shadow' src="https://static.vecteezy.com/system/resources/previews/008/568/886/non_2x/website-page-not-found-error-404-worried-robot-character-with-magnifying-glass-in-hand-site-crash-on-technical-work-eps-web-design-template-with-chatbot-mascot-cartoon-online-bot-assistance-failure-vector.jpg" alt="Error sign" />
        <h1 className='text-4xl text-pink-400 font-bold'>404 Page Not Found</h1>
        <Link to="/" className='inline-flex items-center justify-center px-6 md:px-8 py-3 text-base font-bold leading-6 text-white bg-indigo-600 border border-transparent rounded-full hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 cursor-pointer'>Go Back Home</Link>
      </div>
    );
};

export default Error;