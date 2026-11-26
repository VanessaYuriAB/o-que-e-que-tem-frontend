import { useState, useCallback } from 'react';
import useAuthStore from '../../../store/useAuthStore.js';
import * as adminService from '../services/adminService.js';
import errorHandler from '../../../shared/utils/errorHandler.js';

function useAdmin() {
  const [deliveryLoading, setDeliveryLoading] = useState(false);
  const [deliveryLocalError, setDeliveryLocalError] = useState(null);
  const [deliveryOrders, setDeliveryOrders] = useState([]);

  const { setGlobalErrorAction } = useAuthStore.getState();

  // DeliveryAdmin (consumido em efeito)
  const getDeliveryOrders = useCallback(async () => {
    setDeliveryLoading(true);
    setDeliveryLocalError(null);
    setDeliveryOrders([]);

    setGlobalErrorAction(null);

    try {
      const orders = await adminService.getOrdersByToday();

      const deliveryOrders = orders.filter((order) => order.method === 'delivery');

      console.log('pedidos avulsos delivery', deliveryOrders);

      setDeliveryOrders(deliveryOrders);
    } catch (error) {
      const handledError = errorHandler(error);

      setDeliveryOrders([]);

      if (handledError.scope === 'global') {
        setGlobalErrorAction(handledError);
      } else if (handledError.scope === 'local') {
        setDeliveryLocalError(handledError);
      }
    } finally {
      setDeliveryLoading(false);
    }
  }, [setGlobalErrorAction]);

  return { getDeliveryOrders, deliveryLoading, deliveryLocalError, deliveryOrders };
}

export default useAdmin;
