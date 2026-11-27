import DeliveryAdminTables from './components/delivery-admin-tables/DeliveryAdminTables.jsx';
import { useOutletContext } from 'react-router-dom';
import useOrdersDerived from '../../../hooks/useOrdersDerived.js';

function DeliveryAdmin() {
  const orders = useOutletContext();

  const { deliveryOrders } = useOrdersDerived(orders);

  console.log('deliveryOrders', deliveryOrders);

  return (
    <section className="admin__delivery">
      <h3 className="admin__delivery-title">Para entregar</h3>

      <DeliveryAdminTables deliveryOrders={deliveryOrders} />
    </section>
  );
}

export default DeliveryAdmin;
