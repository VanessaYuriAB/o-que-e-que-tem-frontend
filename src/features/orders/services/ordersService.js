import decideMockOrApi from '../../../shared/utils/helperMockOrApi.js';
import apiFetch from '../../../services/api.js';
import FAKE_ERRORS from '../../../shared/constants/mockConfig.js';
import { fakeApiError, fakeApi } from '../../../shared/utils/fakeApi.js';
import orders from '../../../mocks/fakeOrdersDb.js';
import useAuthStore from '../../../store/useAuthStore.js';
import generateMockOrderNumber from '../../../shared/utils/generateMockOrderNumber.js';

// Rastrear pedidos avulsos (nº do pedido + email)
export async function getOrderByNumber(orderData) {
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.getOrderByNumber) {
        await fakeApiError('mockFn com err = true no getOrderByNumber do ordersService');
      }

      // Simula a verificação do servidor
      const orderFinded = orders.find(
        (order) =>
          order.orderNumber === orderData.orderNumber &&
          order.customerSnapshot.email === orderData.email
      );

      if (orderFinded === undefined) {
        await fakeApiError(`O pedido ${orderData.orderNumber} não foi localizado`, 404);
      }

      return await fakeApi(orderFinded);
    };

    const apiFn = async () => {
      return await apiFetch(`/orders/${orderData.orderNumber}?email=${orderData.email}`);
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return typeof data === 'object' ? data : {};
  } catch (cause) {
    throw new Error('Falha no ordersService.getOrderByNumber', { cause });
  }
}

// Enviar pedido avulso (Checkout)
export async function sendOrderToServer(order) {
  try {
    const mockFn = async () => {
      const user = useAuthStore.getState().user;

      if (FAKE_ERRORS.sendOrderToServer) {
        await fakeApiError('mockFn com err = true no sendOrderToServer do ordersService');
      }

      const mealAmount =
        order.meal === 'sopa' ? 25 : order.meal === 'creme' ? 30 : order.meal === 'pate' ? 35 : 0;

      const methodAmount = order.method === 'delivery' ? 10 : 0;

      const totalAmount = mealAmount + methodAmount;

      const mockOrder = {
        _id: 'order-mock',
        owner: user?._id ?? null,
        createdAt: new Date().toISOString(),
        orderNumber: generateMockOrderNumber('orderType'),
        amount: totalAmount,
        ...order,
      };

      // Adiciona pedido no mock de 'orders'
      orders.unshift(mockOrder);

      return await fakeApi(mockOrder, 201);
    };

    const apiFn = async () => {
      // Envia apenas os campos permitidos pela validação do endpoint no backend
      const orderPayload = {
        ...order,
        itemsSnapshot: order.itemsSnapshot.map((item) => {
          return {
            _id: item._id,
            productName: item.productName,
            category: item.category,
            partnerName: item.partnerName,
          };
        }),
      };

      return await apiFetch('/orders', {
        method: 'POST',
        reqBody: orderPayload,
      });
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return typeof data === 'object' ? data : {};
  } catch (cause) {
    throw new Error('Falha no ordersService.sendOrderToServer', { cause });
  }
}
