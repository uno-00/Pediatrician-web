export interface Appointment {
  id: string;
  parentName: string;
  childName: string;
  childAge: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  reason: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: string;
}

const STORAGE_KEY = "littlecare_appointments";

export const getAppointments = (): Appointment[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const addAppointment = (appt: Omit<Appointment, "id" | "status" | "createdAt">): Appointment => {
  const appointments = getAppointments();
  const newAppt: Appointment = {
    ...appt,
    id: crypto.randomUUID(),
    status: "pending",
    createdAt: new Date().toISOString(),
  };
  appointments.push(newAppt);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  return newAppt;
};

export const updateAppointmentStatus = (id: string, status: Appointment["status"]) => {
  const appointments = getAppointments();
  const idx = appointments.findIndex((a) => a.id === id);
  if (idx !== -1) {
    appointments[idx].status = status;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  }
};
