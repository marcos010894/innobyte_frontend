/**
 * Service SSO: endpoints relacionados ao token de login SSO do cliente.
 */
import api from './api';
import { handleApiError } from '../utils/errorHandler';
import type { ApiResponse } from '../types/api.types';

export interface MySsoToken {
  sso_token: string;
}

/**
 * Retorna o token SSO fixo do cliente autenticado (pra colar no InnoFiscal).
 */
export const getMySsoToken = async (): Promise<ApiResponse<MySsoToken>> => {
  try {
    const response = await api.get<MySsoToken>('/sso/my-token');
    return {
      success: true,
      data: response.data,
    };
  } catch (error: any) {
    return {
      success: false,
      message: handleApiError(error),
    };
  }
};
