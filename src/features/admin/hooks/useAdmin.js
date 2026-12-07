import { useState, useCallback } from 'react';
import useAuthStore from '../../../store/useAuthStore.js';
import * as adminService from '../services/adminService.js';
import errorHandler from '../../../shared/utils/errorHandler.js';

function useAdmin() {
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersLocalError, setOrdersLocalError] = useState(null);

  const [updateLoading, setUpdateLoading] = useState(null); // por _id
  const [updateErrorId, setUpdateErrorId] = useState(null); // por _id
  const [updateLocalError, setUpdateLocalError] = useState(null);

  const [addLoading, setAddLoading] = useState(false);
  const [addSuccess, setAddSuccess] = useState(null);
  const [addLocalError, setAddLocalError] = useState(null);

  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [productsLocalError, setProductsLocalError] = useState(null);

  const [deleteLoading, setDeleteLoading] = useState(null); // por _id
  const [deleteErrorId, setDeleteErrorId] = useState(null); // por _id
  const [deleteLocalError, setDeleteLocalError] = useState(null);

  const [msgs, setMsgs] = useState([]);
  const [msgsLoading, setMsgsLoading] = useState(false);
  const [msgsLocalError, setMsgsLocalError] = useState(null);

  const [replyLoading, setReplyLoading] = useState(null); // por _id
  const [replyErrorId, setReplyErrorId] = useState(null); // por _id
  const [replyLocalError, setReplyLocalError] = useState(null);

  const { setGlobalErrorAction } = useAuthStore.getState();

  // Busca pedidos totais, para cálculos de derivados (consumido em efeito)
  const loadOrders = useCallback(async () => {
    setOrdersLoading(true);
    setOrdersLocalError(null);
    setOrders([]);

    setGlobalErrorAction(null);

    try {
      const orders = await adminService.getOrdersByTodayAndTomorrow();
      const subscriptionsOrders = await adminService.getSubscriptionOrdersByTodayAndTomorrow();

      const allTypesOfOrders = [...orders, ...subscriptionsOrders];

      console.log('pedidos totais', allTypesOfOrders);

      setOrders(allTypesOfOrders);
    } catch (error) {
      const handledError = errorHandler(error);

      setOrders([]);

      if (handledError.scope === 'global') {
        setGlobalErrorAction(handledError);
      } else if (handledError.scope === 'local') {
        setOrdersLocalError(handledError);
      }
    } finally {
      setOrdersLoading(false);
    }
  }, [setGlobalErrorAction]);

  // Atualiza 'status' de pedidos totais
  const updateOrderStatus = async (order) => {
    setUpdateLoading(order._id);
    setUpdateErrorId(null);
    setUpdateLocalError(null);

    setGlobalErrorAction(null);

    try {
      await adminService.confirmOrderStatus(order);

      await loadOrders();
    } catch (error) {
      const handledError = errorHandler(error);

      setUpdateErrorId(order._id);

      if (handledError.scope === 'global') {
        setGlobalErrorAction(handledError);
      } else if (handledError.scope === 'local') {
        setUpdateLocalError(handledError);
      }
    } finally {
      setUpdateLoading(null);
    }
  };

  // Cadastra novo produto no menu
  const registerProductMenu = async (product) => {
    setAddLoading(true);
    setAddSuccess(null);
    setAddLocalError(null);

    setGlobalErrorAction(null);

    try {
      const newProduct = await adminService.registerNewProduct(product);

      console.log(newProduct.productName);

      setAddSuccess(newProduct.productName);

      return { success: true };
    } catch (error) {
      const handledError = errorHandler(error);

      if (handledError.scope === 'global') {
        setGlobalErrorAction(handledError);
      } else if (handledError.scope === 'local') {
        setAddLocalError(handledError);
      }

      return { success: false };
    } finally {
      setAddLoading(false);
    }
  };

  // Busca todos os produtos do menu (consumido em efeito)
  const getProducts = useCallback(async () => {
    setProductsLoading(true);
    setProductsLocalError(null);

    setGlobalErrorAction(null);

    try {
      const productsData = await adminService.getAllProducts();

      setProducts(productsData);
    } catch (error) {
      const handledError = errorHandler(error);

      if (handledError.scope === 'global') {
        setGlobalErrorAction(handledError);
      } else if (handledError.scope === 'local') {
        setProductsLocalError(handledError);
      }
    } finally {
      setProductsLoading(false);
    }
  }, [setGlobalErrorAction]);

  // Deleta produto do menu
  const deleteProduct = async (productId) => {
    setDeleteLoading(productId);
    setDeleteErrorId(null);
    setDeleteLocalError(null);

    setGlobalErrorAction(null);

    try {
      await adminService.removeProduct(productId);

      await getProducts();
    } catch (error) {
      const handledError = errorHandler(error);

      setDeleteErrorId(productId);

      if (handledError.scope === 'global') {
        setGlobalErrorAction(handledError);
      } else if (handledError.scope === 'local') {
        setDeleteLocalError(handledError);
      }
    } finally {
      setDeleteLoading(null);
    }
  };

  // Busca mensagens não respondidas
  const getMsgs = useCallback(async () => {
    setMsgsLoading(true);
    setMsgsLocalError(null);

    setGlobalErrorAction(null);

    try {
      const msgsData = await adminService.getMsgsToReply();

      console.log('msgs', msgsData);

      setMsgs(msgsData);
    } catch (error) {
      const handledError = errorHandler(error);

      if (handledError.scope === 'global') {
        setGlobalErrorAction(handledError);
      } else if (handledError.scope === 'local') {
        setMsgsLocalError(handledError);
      }
    } finally {
      setMsgsLoading(false);
    }
  }, [setGlobalErrorAction]);

  // Responde mensagem
  const replyMsg = async (responseData) => {
    const { msg, reply } = responseData;

    if (!reply?.trim()) {
      return;
    }

    setReplyLoading(msg._id);
    setReplyErrorId(null);
    setReplyLocalError(null);

    setGlobalErrorAction(null);

    try {
      await adminService.replyMessage({ ...msg, response: reply });

      await getMsgs();
    } catch (error) {
      const handledError = errorHandler(error);

      setReplyErrorId(msg._id);

      if (handledError.scope === 'global') {
        setGlobalErrorAction(handledError);
      } else if (handledError.scope === 'local') {
        setReplyLocalError(handledError);
      }
    } finally {
      setReplyLoading(null);
    }
  };

  return {
    loadOrders,
    ordersLoading,
    ordersLocalError,
    orders,
    updateOrderStatus,
    updateLoading,
    updateErrorId,
    updateLocalError,
    registerProductMenu,
    addLoading,
    addSuccess,
    addLocalError,
    getProducts,
    productsLoading,
    productsLocalError,
    products,
    deleteProduct,
    deleteLoading,
    deleteErrorId,
    deleteLocalError,
    getMsgs,
    msgsLoading,
    msgsLocalError,
    msgs,
    replyMsg,
    replyLoading,
    replyErrorId,
    replyLocalError,
  };
}

export default useAdmin;
