import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  Alert,
  ScrollView,
} from 'react-native';
import { useRegisterVehicle } from '../hooks/useVehicles';
import { InputField } from '../components/InputField';

export const RegisterVehicleScreen = () => {
  const { register, loading } = useRegisterVehicle();

  const [plate, setPlate] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [ownerId, setOwnerId] = useState(''); // Agregado para el ID del propietario

  const handleSubmit = async () => {
    if (!plate || !brand || !model || !year || !ownerId) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }
const response = await register({
      plate: plate.trim().toUpperCase(), // Limpieza de placa
      brand: brand.trim(),
      model: model.trim(),
      year: parseInt(year, 10), // Convertir a número entero para cumplir con @IsInt()
      ownerId: ownerId.trim(), // Usar el ID del propietario desde el estado
    });

    if (response.success) {
      Alert.alert('Éxito', 'Vehículo registrado correctamente');
      setPlate('');
      setBrand('');
      setModel('');
      setYear('');
      setOwnerId('');
    } else {
      Alert.alert('Error', response.error || 'No se pudo registrar el vehículo');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Registrar Vehículo</Text>

      <InputField
        label="Placa"
        value={plate}
        onChangeText={setPlate}
        placeholder="ABC-123"
      />

      <InputField
        label="Marca"
        value={brand}
        onChangeText={setBrand}
        placeholder="Toyota"
      />

      <InputField
        label="Modelo"
        value={model}
        onChangeText={setModel}
        placeholder="Corolla"
      />

      <InputField
        label="Año"
        value={year}
        onChangeText={setYear}
        placeholder="2024"
        keyboardType="numeric"
      />
        <InputField
        label="ID del Propietario"
        value={ownerId}
        onChangeText={setOwnerId}
        placeholder="ID del propietario"
      />

      <Button
        title={loading ? 'Registrando...' : 'Registrar'}
        onPress={handleSubmit}
        disabled={loading}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
});