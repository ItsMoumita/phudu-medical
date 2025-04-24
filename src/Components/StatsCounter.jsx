import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const StatsCounter = () => {
  const stats = [
    { icon: "🩺", number: 199, label: "Total Doctors" },
    { icon: "⭐⭐⭐ ⭐⭐", number: 467, label: "Total Reviews" },
    { icon: "👨‍⚕️", number: 1900, label: "Patients" },
    { icon: "👥", number: 300, label: "Total Staffs" },
  ];

  return (
    <div className="bg-gray-100 py-12 text-center">
      <h2 className="text-2xl font-bold mb-2">We Provide Best Medical Services</h2>
      <p className="text-gray-500 mb-8">Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {stats.map((item, index) => (
          <StatItem key={index} icon={item.icon} number={item.number} label={item.label} />
        ))}
      </div>
    </div>
  );
};

const StatItem = ({ icon, number, label }) => {
  const { ref, inView } = useInView({
    triggerOnce: true, 
    threshold: 0.5,     
  });

  return (
    <div ref={ref} className="bg-white p-6 rounded-lg shadow text-center">
      <div className="text-4xl mb-2">{icon}</div>
      <div className="text-3xl font-extrabold text-black">
        {inView ? <CountUp end={number} duration={2} /> : '0'}+
      </div>
      <p className="text-gray-600 mt-1">{label}</p>
    </div>
  );
};

export default StatsCounter;