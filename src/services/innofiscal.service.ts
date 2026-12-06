/**
 * Service de integração com InnoFiscal (consumida pelo InnoSystem via SSO
 * bidirecional). Backend guarda o X-API-Key em usuarios.innofiscal_api_key.
 * Aqui só proxy do GET /api/innofiscal/produtos.
 */
import api from './api';
import { handleApiError } from '../utils/errorHandler';
import type { ApiResponse } from '../types/api.types';

export interface InnofiscalProduto {
  id: number;
  empresa_id: number;
  empresa_nome: string;
  codigo: string;
  ean?: string | null;
  nome: string;
  ncm?: string | null;
  preco_venda: number;
  ativo: boolean;
}

export interface InnofiscalProdutosResponse {
  items: InnofiscalProduto[];
  total: number;
  limit: number;
  offset: number;
}

export interface GetProdutosParams {
  busca?: string;
  empresa_id?: number;
  limit?: number;
  offset?: number;
}

export const getProdutosInnofiscal = async (
  params: GetProdutosParams = {}
): Promise<ApiResponse<InnofiscalProdutosResponse>> => {
  try {
    const response = await api.get<InnofiscalProdutosResponse>('/innofiscal/produtos', {
      params,
    });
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
