const APPOINTMENTS_KEY = "appointments";

// Get all appointments from local storage
export const getAppointments = () => {
  const appointments = localStorage.getItem(APPOINTMENTS_KEY);
  return appointments ? JSON.parse(appointments) : [];
};

// Add a new appointment
export const addAppointment = (appointment) => {
  const appointments = getAppointments();
  const isAlreadyBooked = appointments.some(
    (appt) => appt.doctorId === appointment.doctorId
  );

  if (isAlreadyBooked) {
    return { success: false, message: "You have already booked this doctor." };
  }

  appointments.push(appointment);
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
  return { success: true, message: "Appointment booked successfully!" };
};

// Remove an appointment
export const removeAppointment = (doctorId) => {
  const appointments = getAppointments();
  const updatedAppointments = appointments.filter(
    (appt) => appt.doctorId !== doctorId
  );
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(updatedAppointments));
};