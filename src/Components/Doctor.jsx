import React from 'react';
import { Link } from 'react-router';

const Doctor = ({doctor}) => {

    const {name, image, specialization, experience, registrationNumber} = doctor || {}
    return (
        <div className='w-10/12 mx-auto'>
            <div className="rounded-2xl overflow-hidden shadow-md p-4 bg-white">
        <img
          className="w-full object-fill h-56 object-cover rounded-2xl"
          src={image}
          alt="Doctor"
        />
        <div className="p-4">
          {/* Pills */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 text-sm font-medium text-green-700 bg-green-100 rounded-full">
              Available
            </span>
            <span className="px-3 py-1 text-sm font-medium text-blue-700 bg-blue-100 rounded-full">
              {experience} Experience
            </span>
          </div>
  
          {/* Name & Degree */}
          <h3 className="text-lg font-semibold text-gray-800">
           {name}
          </h3>
          <p className="text-sm text-gray-600 mb-2">
            {specialization}
          </p>
  
          {/* Registration */}
          <p className="text-sm text-gray-500">
            <span className="mr-1">®</span>Reg No: {registrationNumber}
          </p>
  
         
          <Link to="" className="mt-8 inline-flex items-center justify-center  px-6 md:px-8 py-2 text-base font-bold leading-6 text-white bg-indigo-600 border border-transparent rounded-full md:w-auto hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 cursor-pointer">View Details
        </Link>
        </div>
      </div>
        </div>
    );
};

export default Doctor;