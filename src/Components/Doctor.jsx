import React from 'react';
import { Link } from 'react-router';

const Doctor = ({doctor}) => {

    const {name, image, specialization, experience, registrationNumber} = doctor || {}
    return (
        <div className='w-10/12 mx-auto'>
            <div className="rounded-2xl overflow-hidden shadow-md p-4 bg-white">
        <img
          className="w-full object-fill h-56  rounded-2xl"
          src={image}
          alt="Doctor"
        />
        <div className="p-4">
     
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="px-3 py-1 text-sm font-medium text-green-700 bg-green-100 rounded-full">
              Available
            </span>
            <span className="px-3 py-1 text-sm font-medium text-blue-700 bg-blue-100 rounded-full">
              {experience} Experience
            </span>
          </div>
  
      
          <h3 className="text-lg font-semibold text-gray-800">
           {name}
          </h3>
          <p className="text-sm text-gray-600 mb-2">
            {specialization}
          </p>
  
        
          <p className="text-sm text-gray-500 mb-6">
            <span className="mr-1">®</span>Reg No: {registrationNumber}
          </p>
  
         
          <Link  to={`/doctor/${doctor.id}`} className="relative inline-flex items-center justify-center p-4 px-6 py-3 overflow-hidden font-medium text-indigo-600 transition duration-300 ease-out border-2 border-indigo-500 rounded-full shadow-md group">
     <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-indigo-500 group-hover:translate-x-0 ease">
         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
     </span>
     <span className="absolute flex items-center justify-center w-full h-full text-indigo-500 transition-all duration-300 transform group-hover:translate-x-full ease">View Details</span>
     <span class="relative invisible">View details</span>
 </Link>
        </div>
      </div>
        </div>
    );
};

export default Doctor;