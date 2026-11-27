import { useState, useCallback } from 'react';
import useAuthStore from '../../../store/useAuthStore.js';
import * as adminService from '../services/adminService.js';
import errorHandler from '../../../shared/utils/errorHandler.js';

function useAdmin() {
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersLocalError, setOrdersLocalError] = useState(null);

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

  return { loadOrders, ordersLoading, ordersLocalError, orders };
}

export default useAdmin;
