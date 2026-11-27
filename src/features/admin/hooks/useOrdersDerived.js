import { useMemo } from 'react';

function useOrdersDerived(orders) {
  // DeliveryAdmin
  const deliveryOrders = useMemo(
    () => orders?.filter((order) => order.method === 'delivery'),
    [orders]
  );

  // DriveThruAdmin
  const driveThruOrders = useMemo(
    () => orders?.filter((order) => order.method === 'drive-thru'),
    [orders]
  );

  return {
    deliveryOrders,
    driveThruOrders,
  };
}

export default useOrdersDerived;
