// src/screens/CreateAppointmentScreen.tsx
import React, { useState } from 'react';
import { ScrollView, Alert } from 'react-native';
import { Button, Input } from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';
import { useDoctors } from '../hooks/useDoctors';
import { appointmentService } from '../services/appointmentService';
import { Doctor } from '../types/appointment';

import Header from '../components/Header';
import DoctorList from '../components/DoctorList';
import TimeSlotList from '../components/TimeSlotList';
import { Container, Title, SectionTitle, ErrorText, styles } from './CreateAppointmentScreen.styles';

const CreateAppointmentScreen: React.FC = () => {
  const { user } = useAuth();
  const navigation = useNavigation();
  const { doctors, loading: loadingDoctors, error: doctorsError } = useDoctors();

  const [date, setDate] = useState('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const handleCreateAppointment = async () => {
    if (!date || !selectedTime || !selectedDoctor) {
      setFormError('Por favor, preencha a data e selecione um médico e horário.');
      return;
    }
    
    setFormError('');
    setIsSubmitting(true);
    
    try {
      await appointmentService.createAppointment(date, selectedTime, selectedDoctor, user);
      Alert.alert('Sucesso!', 'Consulta agendada com sucesso!');
      navigation.goBack();
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Erro ao agendar consulta.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container>
      <Header />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Title>Agendar Consulta</Title>

        <Input
          placeholder="Data (DD/MM/AAAA)"
          value={date}
          onChangeText={setDate}
          containerStyle={styles.input}
          keyboardType="numeric"
        />

        <SectionTitle>Selecione um Horário</SectionTitle>
        <TimeSlotList onSelectTime={setSelectedTime} selectedTime={selectedTime} />

        <SectionTitle>Selecione um Médico</SectionTitle>
        {loadingDoctors && <ErrorText>Carregando médicos...</ErrorText>}
        {doctorsError && <ErrorText>{doctorsError}</ErrorText>}
        {!loadingDoctors && !doctorsError && (
          <DoctorList
            doctors={doctors}
            onSelectDoctor={setSelectedDoctor}
            selectedDoctorId={selectedDoctor?.id}
          />
        )}
        
        {formError ? <ErrorText>{formError}</ErrorText> : null}

        <Button
          title="Agendar"
          onPress={handleCreateAppointment}
          loading={isSubmitting}
          containerStyle={styles.button}
          buttonStyle={styles.buttonStyle}
        />
        <Button
          title="Cancelar"
          onPress={() => navigation.goBack()}
          containerStyle={styles.button}
          buttonStyle={styles.cancelButton}
        />
      </ScrollView>
    </Container>
  );
};

export default CreateAppointmentScreen;