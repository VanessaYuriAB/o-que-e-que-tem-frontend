import FAKE_ERRORS from '../../../shared/constants/mockConfig.js';
import { fakeApiError, fakeApi } from '../../../shared/utils/fakeApi.js';
import orders from '../../../mocks/fakeOrdersDb.js';
import apiFetch from '../../../services/api.js';
import decideMockOrApi from '../../../shared/utils/helperMockOrApi.js';
import subscriptionOrders from '../../../mocks/fakeSubscriptionOrdersDb.js';

// Buscar pedidos avulsos por data atual e data seguinte
export async function getOrdersByTodayAndTomorrow() {
  const today = new Date();
  const todayString = today.toISOString().split('T')[0];

  const tomorrow = new Date(today); // cópia
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowString = tomorrow.toISOString().split('T')[0];

  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.getOrdersByTodayAndTomorrow) {
        await fakeApiError('mockFn com err = true no getOrdersByTodayAndTomorrow do adminService');
      }

      // Simula a verificação do servidor
      const todayOrders = orders.filter((order) => order.createdAt.split('T')[0] === todayString);
      const tomorrowOrders = orders.filter(
        (order) => order.createdAt.split('T')[0] === tomorrowString
      );

      const findedOrders = [...todayOrders, ...tomorrowOrders];

      console.log('tds pedidos avulsos', findedOrders);

      return await fakeApi(findedOrders);
    };

    const apiFn = async () => {
      return await apiFetch(`/admin/orders/${todayString}`);
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return Array.isArray(data) ? data : [];
  } catch (cause) {
    throw new Error('Falha no adminService.getOrdersByTodayAndTomorrow', { cause });
  }
}

// Buscar pedidos de assinatura por data atual e data seguinte
export async function getSubscriptionOrdersByTodayAndTomorrow() {
  const today = new Date();
  const todayString = today.toISOString().split('T')[0];

  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.getSubscriptionOrdersByTodayAndTomorrow) {
        await fakeApiError(
          'mockFn com err = true no getSubscriptionOrdersByTodayAndTomorrow do adminService'
        );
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
    throw new Error('Falha no adminService.getSubscriptionOrdersByTodayAndTomorrow', { cause });
  }
}

// Confirmar entrega de pedidos (avulsos e de assinatura)
export async function confirmOrderStatus(order) {
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.confirmOrderStatus) {
        await fakeApiError('mockFn com err = true no confirmOrderStatus do adminService');
      }

      // Simula a atualização no servidor, sem persistência local, apenas para desenvolver o fluxo
      if (order.orderNumber.startsWith('S')) {
        const subscriptionOrder = subscriptionOrders.find(
          (subscriptionOrder) => subscriptionOrder._id === order._id
        );

        if (subscriptionOrder === undefined) {
          await fakeApiError(`O pedido ${order.orderNumber} não foi localizado`, 404);
        }

        subscriptionOrder.status = 'entregue';

        return await fakeApi(subscriptionOrder);
      } else {
        const oneOffOrder = orders.find((item) => item._id === order._id);

        if (oneOffOrder === undefined) {
          await fakeApiError(`O pedido ${order.orderNumber} não foi localizado`, 404);
        }

        oneOffOrder.status = 'entregue';

        return await fakeApi(oneOffOrder);
      }
    };

    const apiFn = async () => {
      return await apiFetch(`/admin/status/all-orders/${order._id}?n=${order.orderNumber}`);
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return typeof data === 'object' ? data : {};
  } catch (cause) {
    throw new Error('Falha no adminService.confirmOrderStatus', { cause });
  }
}
