import FAKE_ERRORS from '../../../shared/constants/mockConfig.js';
import { fakeApiError, fakeApi } from '../../../shared/utils/fakeApi.js';
import orders from '../../../mocks/fakeOrdersDb.js';
import apiFetch from '../../../services/api.js';
import decideMockOrApi from '../../../shared/utils/helperMockOrApi.js';
import subscriptionOrders from '../../../mocks/fakeSubscriptionOrdersDb.js';
import { todayString, tomorrowString } from '../utils/getLocalDateString.js';
import itemsMenu from '../../../mocks/fakeMenuDb.js';
import messages from '../../../mocks/fakeMessagesDb.js';

// Buscar pedidos avulsos por data atual e data seguinte
async function getOrdersByTodayAndTomorrow() {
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
async function getSubscriptionOrdersByTodayAndTomorrow() {
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.getSubscriptionOrdersByTodayAndTomorrow) {
        await fakeApiError(
          'mockFn com err = true no getSubscriptionOrdersByTodayAndTomorrow do adminService'
        );
      }

      // Simula a verificação do servidor
      const subscriptionOrdersFinded = subscriptionOrders.filter(
        (subscriptionOrder) =>
          subscriptionOrder.day.split('T')[0] === todayString ||
          subscriptionOrder.day.split('T')[0] === tomorrowString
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
async function confirmOrderStatus(order) {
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
          await fakeApiError(
            `Falha no adminService.confirmOrderStatus: Pedido ${order.orderNumber} não encontrado`,
            404
          );
        }

        subscriptionOrder.status = 'entregue';

        return await fakeApi(null, 204); // 204 No Content
      } else {
        const oneOffOrder = orders.find((item) => item._id === order._id);

        if (oneOffOrder === undefined) {
          await fakeApiError(
            `Falha no adminService.confirmOrderStatus: Pedido ${order.orderNumber} não encontrado`,
            404
          );
        }

        oneOffOrder.status = 'entregue';

        return await fakeApi(null, 204); // 204 No Content
      }
    };

    const apiFn = async () => {
      return await apiFetch(`/admin/status/all-orders/${order._id}?n=${order.orderNumber}`, {
        method: 'PATCH',
        // sem reqBody > sem header (definido em apiFetch)
      });
    };

    await decideMockOrApi(mockFn, apiFn); // 204 No Content
  } catch (cause) {
    throw new Error('Falha no adminService.confirmOrderStatus', { cause });
  }
}

// Cadastrar novo produto
async function registerNewProduct(newProduct) {
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.registerNewProduct) {
        await fakeApiError('mockFn com err = true no registerNewProduct do adminService');
      }

      const productExists = itemsMenu.some((item) => {
        return (
          item.productName === newProduct.productName &&
          item.partnerName === newProduct.partnerName &&
          item.availableUntil === newProduct.availableUntil
        );
      });

      if (productExists) {
        await fakeApiError('Falha no adminService.registerNewProduct: Produto já cadastrado', 409);
      }

      const newProductData = {
        _id: String(itemsMenu.length + 1),
        productName: newProduct.productName,
        category: newProduct.category,
        qtyAvailable: newProduct.qtyAvailable,
        partnerName: newProduct.partnerName,
        availableUntil: newProduct.availableUntil,
      };

      itemsMenu.push(newProductData);

      return await fakeApi(newProductData, 201);
    };

    const apiFn = async () => {
      return await apiFetch('/admin/menu', {
        method: 'POST',
        // header já definido em apiFetch
        reqBody: newProduct, // captura dados do escopo externo via closure
      });
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return typeof data === 'object' ? data : {};
  } catch (cause) {
    throw new Error('Falha no adminService.registerNewProduct', { cause });
  }
}

// Buscar catálogo de todos os produtos
async function getAllProducts() {
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.getAllProducts) {
        await fakeApiError('mockFn com err = true no getAllProducts do adminService');
      }

      return await fakeApi({ itemsMenu });
    };

    const apiFn = async () => {
      return await apiFetch('/admin/menu');
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return Array.isArray(data?.itemsMenu) ? data.itemsMenu : [];
  } catch (cause) {
    throw new Error('Falha no adminService.getAllProducts', { cause });
  }
}

// Remover produto
async function removeProduct(productId) {
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.removeProduct) {
        await fakeApiError('mockFn com err = true no removeProduct do adminService');
      }

      // Simula a remoção do produto no banco de dados, apenas para desenvolver o fluxo
      const productIndex = itemsMenu.findIndex((item) => item._id === productId);

      if (productIndex === -1) {
        await fakeApiError(
          `Falha no adminService.removeProduct: Produto ${productId} não encontrado`,
          404
        );
      }

      itemsMenu.splice(productIndex, 1);

      return await fakeApi(null, 204); // 204 No Content
    };

    const apiFn = async () => {
      return await apiFetch(`/admin/menu/${productId}`, {
        method: 'DELETE',
        // sem reqBody > sem header (definido em apiFetch)
      });
    };

    await decideMockOrApi(mockFn, apiFn); // 204 No Content
  } catch (cause) {
    throw new Error('Falha no adminService.removeProduct', { cause });
  }
}

// Buscar mensagens não respondidas
async function getMsgsToReply() {
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.getMsgsToReply) {
        await fakeApiError('mockFn com err = true no getMsgsToReply do adminService');
      }

      console.log('messages', messages);

      const msgsToReply = messages.filter((msg) => msg.status === false);

      const sortedMsgs = msgsToReply.toSorted(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
      );

      return await fakeApi(sortedMsgs);
    };

    const apiFn = async () => {
      return await apiFetch('/admin/messages');
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return Array.isArray(data) ? data : [];
  } catch (cause) {
    throw new Error('Falha no adminService.getMsgsToReply', { cause });
  }
}

// Responder mensagem
async function replyMessage(msgData) {
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.replyMessage) {
        await fakeApiError('mockFn com err = true no replyMessage do adminService');
      }

      // Simula a atualização no servidor, sem persistência local + envio de notificação, apenas para desenvolver o fluxo
      const msg = messages.find((message) => message._id === msgData._id);

      msg.status = true;
      msg.responseAt = new Date();
      msg.response = msgData.response;

      return await fakeApi(null, 204); // 204 No Content
    };

    const apiFn = async () => {
      return await apiFetch(`/admin/messages/${msgData._id}`, {
        method: 'POST',
        // header já definido em apiFetch
        reqBody: { response: msgData.response, method: msgData.method },
      });
    };

    await decideMockOrApi(mockFn, apiFn); // 204 No Content
  } catch (cause) {
    throw new Error('Falha no adminService.replyMessage', { cause });
  }
}

export {
  getOrdersByTodayAndTomorrow,
  getSubscriptionOrdersByTodayAndTomorrow,
  confirmOrderStatus,
  registerNewProduct,
  getAllProducts,
  removeProduct,
  getMsgsToReply,
  replyMessage,
};
