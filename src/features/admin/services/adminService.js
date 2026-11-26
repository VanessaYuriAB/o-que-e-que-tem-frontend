import FAKE_ERRORS from '../../../shared/constants/mockConfig.js';
import { fakeApiError, fakeApi } from '../../../shared/utils/fakeApi.js';
import orders from '../../../mocks/fakeOrdersDb.js';
import apiFetch from '../../../services/api.js';
import decideMockOrApi from '../../../shared/utils/helperMockOrApi.js';
import subscriptionOrders from '../../../mocks/fakeSubscriptionOrdersDb.js';

// Buscar pedidos avulsos por data atual
export async function getOrdersByToday() {
  const today = new Date();
  const todayString = today.toISOString().split('T')[0];

  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.getOrdersByToday) {
        await fakeApiError('mockFn com err = true no getOrdersByToday do adminService');
      }

      // Simula a verificação do servidor
      const ordersFinded = orders.filter((order) => order.createdAt.split('T')[0] === todayString);

      console.log('tds pedidos avulsos', ordersFinded);

      return await fakeApi(ordersFinded);
    };

    const apiFn = async () => {
      return await apiFetch(`/admin/orders/${todayString}`);
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return Array.isArray(data) ? data : [];
  } catch (cause) {
    throw new Error('Falha no adminService.getOrdersByToday', { cause });
  }
}

// Buscar pedidos de assinatura por data atual
export async function getSubscriptionOrdersByToday() {
  const today = new Date();
  const todayString = today.toISOString().split('T')[0];

  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.getSubscriptionOrdersByToday) {
        await fakeApiError('mockFn com err = true no getSubscriptionOrdersByToday do adminService');
      }

      // Simula a verificação do servidor
      const subscriptionOrdersFinded = subscriptionOrders.filter(
        (subscriptionOrder) => subscriptionOrder.day.split('T')[0] === todayString
      );

      console.log('tds pedidos de assinatura', subscriptionOrdersFinded);

      return await fakeApi(subscriptionOrdersFinded);
    };

    const apiFn = async () => {
      return await apiFetch(`/admin/subscriptions/orders/${todayString}`);
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return Array.isArray(data) ? data : [];
  } catch (cause) {
    throw new Error('Falha no adminService.getSubscriptionOrdersByToday', { cause });
  }
}
