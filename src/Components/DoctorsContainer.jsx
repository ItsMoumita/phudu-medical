import React, { useState } from 'react';
import Doctor from './Doctor';
import { Link } from 'react-router';

const DoctorsContainer = ({doctors}) => {
    const [showAll, setShowAll] = useState(false);


    const handleToggle = () => {
      setShowAll(prev => !prev);
    };

    const visibleDoctors = showAll ? doctors : doctors.slice(0, 6);
    return (
        <div className='py-12 items-center'>
            <div className='text-center mb-8 space-y-6'>
                <h1 className='text-3xl font-bold'>Our Best Doctors</h1>
                <p className='text-base text-gray-600 w-3/4 mx-auto'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8'>
              
                 {visibleDoctors.map((doctor) => (
                    <Doctor key={doctor._id} doctor={doctor} />
                  ))}
              
           </div>
           <div className="flex justify-center mt-16">
               <Link to="" onClick={handleToggle} className="inline-flex items-center justify-center px-6 md:px-8 py-4 text-base font-bold leading-6 text-white bg-indigo-600 border border-transparent rounded-full md:w-auto hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 cursor-pointer"> {showAll ? 'View Less' : 'Show All Doctors'}</Link>
      </div>
        </div>
    );
};

export default DoctorsContainer;