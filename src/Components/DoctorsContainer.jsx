import React from 'react';
import Doctor from './Doctor';

const DoctorsContainer = ({doctors}) => {
     console.log(doctors);
    return (
        <div className='py-12'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8'>
              {
                doctors.map((doctor) => (  
                    <Doctor key={doctor._id} doctor={doctor} />
                ))
              }
           </div>
           <button>View All Doctors</button>
        </div>
    );
};

export default DoctorsContainer;