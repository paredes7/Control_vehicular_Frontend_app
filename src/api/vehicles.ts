import apiClient from './client';
import { RegisterVehicleDto } from '../types/vehicle';

export const apiRegisterVehicle = async (
  vehicleData: RegisterVehicleDto
) => {
  try {
    const response = await apiClient.post(
      '/vehicles/register',
      vehicleData
    );

    return response.data;
  } catch (error: any) {
    throw (
      error?.response?.data?.message ||
      error?.message ||
      'Error de conexión'
    );
  }
};