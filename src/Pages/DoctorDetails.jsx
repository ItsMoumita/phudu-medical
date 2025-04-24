import React from "react";
import { Link, useLoaderData, useNavigate } from "react-router";
import { addAppointment } from "../utilities/LocalStorage";
import { toast } from "react-toastify";

const DoctorDetails = () => {
  const doctor = useLoaderData();
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    const result = addAppointment({
      doctorId: doctor.id,
      name: doctor.name,
      fee: doctor.fee,
      education: doctor.education,
      speciality: doctor.speciality,
    });

    if (result.success) {
      toast.success(result.message);
      navigate("/bookings");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-8/12 mx-auto my-4">
      {/* Doctor's Profile Details */}
      <div className="rounded-2xl bg-white shadow-md p-6 lg:p-8 text-center">
        <h1 className="font-bold text-3xl mb-4">Doctor's Profile Details</h1>
        <p className="text-base text-gray-600 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
          tempus tristique turpis imperdiet mattis. Donec dignissim volutpat
          augue.
        </p>
      </div>

      {/* Doctor's Information Card */}
      <div className="rounded-2xl bg-white shadow-md p-6 lg:p-8 text-start">
        <div className="card card-side shadow-sm flex items-center">
          <figure className="w-1/3">
            <img
              src={doctor.image || "https://via.placeholder.com/150"}
              alt={doctor.name}
              className="rounded-lg"
            />
          </figure>
          <div className="card-body w-2/3">
            <h1 className="card-title text-2xl font-bold">{doctor.name}</h1>
            <p className="text-sm text-gray-600 mb-2">{doctor.education}</p>
            <p className="text-sm text-gray-600 mb-2">{doctor.speciality}</p>
            <p className="text-sm text-gray-600">Working at</p>
            <p className="text-lg font-bold mb-2">{doctor.workplace}</p>
            <hr className="text-gray-300" />
            <p className="text-sm text-gray-600 mb-2">
              Registration No: {doctor.registrationNumber}
            </p>
            <hr className="text-gray-300" />
            <p className="text-sm text-gray-600 mb-2">
              Consultation Fee: {doctor.fee} Tk
            </p>
          </div>
        </div>
      </div>

      {/* Appointment Section */}
      <div className="rounded-2xl bg-white shadow-md p-6 lg:p-8 text-center">
        <h2 className="font-bold text-2xl mb-4">Book an Appointment</h2>
        <p className="text-sm text-gray-600 mb-6">
          Due to high patient volume, we are currently accepting appointments
          for today only. We appreciate your understanding and cooperation.
        </p>
        <button
          onClick={handleBookAppointment}
          className="bg-blue-500 w-full text-white px-6 py-3 rounded-2xl font-bold hover:bg-blue-600"
        >
          Book Appointment Now
        </button>
      </div>
    </div>
  );
};

export default DoctorDetails;