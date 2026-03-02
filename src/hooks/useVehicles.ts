import { useState } from 'react';
import { apiRegisterVehicle } from '../api/vehicles';

interface RegisterSuccess {
  success: true;
  data: any;
}

interface RegisterError {
  success: false;
  error: string;
}

type RegisterResponse = RegisterSuccess | RegisterError;

export const useRegisterVehicle = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = async (data: any): Promise<RegisterResponse> => {
    setLoading(true);
    setError(null);

    try {
      const result = await apiRegisterVehicle(data);
      return { success: true, data: result };
    } catch (err: any) {
      const message =
        typeof err === 'string'
          ? err
          : err?.message || 'Error al registrar vehículo';

      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  return { register, loading, error };
};