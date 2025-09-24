import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appointment, Doctor } from '../types/appointment';
import { User } from '../types/auth';

const APPOINTMENTS_KEY = '@MedicalApp:appointments';

export const appointmentService = {
  createAppointment: async (
    date: string, 
    time: string, 
    doctor: Doctor, 
    patient: User | null
  ): Promise<void> => {
    if (!date || !time || !doctor || !patient) {
      throw new Error('Todos os campos são obrigatórios para criar uma consulta.');
    }

    const storedAppointments = await AsyncStorage.getItem(APPOINTMENTS_KEY);
    const appointments: Appointment[] = storedAppointments ? JSON.parse(storedAppointments) : [];

    const newAppointment: Appointment = {
      id: Date.now().toString(),
      patientId: patient.id,
      patientName: patient.name,
      doctorId: doctor.id,
      doctorName: doctor.name,
      date,
      time,
      specialty: doctor.specialty,
      status: 'pending',
    };

    appointments.push(newAppointment);

    await AsyncStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
  },
};