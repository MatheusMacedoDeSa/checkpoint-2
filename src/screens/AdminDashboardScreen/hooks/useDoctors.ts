
import { useState, useEffect, useCallback } from 'react';
import { authApiService } from '../services/authApi';
import { User } from '../types/auth';
import { Doctor } from '../types/appointment';

const convertUsersToDoctors = (users: User[]): Doctor[] => {
  return users.map(user => ({
    id: user.id,
    name: user.name,
    specialty: user.role === 'doctor' && 'specialty' in user 
      ? user.specialty 
      : 'Especialidade não informada',
    image: user.image
  }));
};

export const useDoctors = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDoctors = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const usersData = await authApiService.getAllDoctors();
      const doctorsData = convertUsersToDoctors(usersData);
      setDoctors(doctorsData);
    } catch (err) {
      console.error('Erro ao carregar médicos:', err);
      setError('Não foi possível carregar os médicos. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDoctors();
  }, [fetchDoctors]);

  return { doctors, loading, error, refreshDoctors: fetchDoctors };
};