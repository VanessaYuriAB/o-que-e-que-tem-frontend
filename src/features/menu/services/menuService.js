import decideMockOrApi from '../../../shared/utils/helperMockOrApi.js';
import { fakeApi, fakeApiError } from '../../../shared/utils/fakeApi.js';
import itemsMenu from '../../../mocks/fakeMenuDb.js';
import FAKE_ERRORS from '../../../shared/constants/mockConfig.js';
import apiFetch from '../../../services/api.js';

async function getMenu() {
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.getMenu) {
        await fakeApiError('mockFn com err = true no getMenu do menuService'); // Promise.reject envia para o bloco catch
      }

      // DEMO: Polling: simula atualização de estoque depois que a aplicação já carregou
      setTimeout(() => {
        itemsMenu[3].qtyAvailable = 5;

        // Executa apenas em ambiente de desenvolvimento
        if (import.meta.env.DEV) {
          console.info('[DEMO] Estoque de mandioca atualizado para 5 unidades');
        }
      }, 10000);

      const today = new Date().toISOString().split('T')[0];

      const validItems = itemsMenu.filter(
        (item) => item.qtyAvailable > 0 && item.availableUntil >= today
      );

      return await fakeApi({ validItems });
    };

    const apiFn = async () => {
      return await apiFetch('/menu'); // sem parâmetros de 'options' pq é um GET
    };

    const { data } = await decideMockOrApi(mockFn, apiFn); // pq a resposta é configurada como { data: ..., status: ... }, tanto em fakeApi quando em api

    return Array.isArray(data?.validItems) ? data.validItems : [];
  } catch (cause) {
    // Erro HTTP ou de rede
    // Mantém erros originais da apiFetch (ou fakes), adicionando contexto - cause tem type, status e data/message; o contexto está na mensagem
    throw new Error('Falha no getMenu', { cause });
  }
}

export default getMenu;
