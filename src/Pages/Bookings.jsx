import React from "react";
import { getAppointments, removeAppointment } from "../utilities/LocalStorage";
import { Link } from "react-router";
import { toast } from "react-toastify";

const Bookings = () => {
  const appointments = getAppointments();

  const handleCancelAppointment = (doctorId) => {
    removeAppointment(doctorId);
    toast.success("Appointment canceled successfully!");
    window.location.reload(); // Refresh the page to update the list
  };

  if (appointments.length === 0) {
    return (
      <div className="text-center mt-12">
        <h1 className="text-2xl font-bold mb-4">No Appointments Found</h1>
        <Link
          to="/"
          className="bg-blue-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-600"
        >
          Go to Homepage
        </Link>
      </div>
    );
  }

  return (
    <div className="w-8/12 mx-auto my-8">
        
      <h1 className="text-3xl font-bold mb-6">My Today Appointments</h1>
      <p className="text-gray-600 mb-8">
        Our platform connects you with verified, experienced doctors across
        various specialties — all at your convenience.
      </p>
      <div className="flex flex-col gap-6">
        {appointments.map((appointment) => (
          <div
            key={appointment.doctorId}
            className="flex justify-between items-center bg-white shadow-md p-6 rounded-lg"
          >
            <div>
              <h2 className="text-xl font-bold">{appointment.name}</h2>
              <p className="text-sm text-gray-600">{appointment.education}</p>
              <p className="text-sm text-gray-600">{appointment.speciality}</p>
              <p className="text-sm text-gray-600">
                Appointment Fee: {appointment.fee} Tk
              </p>
            </div>
            <button
              onClick={() => handleCancelAppointment(appointment.doctorId)}
              className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-600"
            >
              Cancel Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookings;