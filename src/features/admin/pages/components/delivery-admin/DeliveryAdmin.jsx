import { useEffect } from 'react';
import useAdmin from '../../../hooks/useAdmin.js';
import Loader from '../../../../../shared/components/ui/loader/Loader.jsx';
import Toast from '../../../../../shared/components/ui/toast/Toast.jsx';

function DeliveryAdmin() {
  const { getDeliveryOrders, deliveryLoading, deliveryLocalError, deliveryOrders } = useAdmin();

  useEffect(() => {
    getDeliveryOrders();
  }, [getDeliveryOrders]);

  if (deliveryLoading) {
    return <Loader className="admin__delivery-loader" />;
  }

  if (deliveryLocalError) {
    return <Toast className="admin__delivery-toast" message={deliveryLocalError.message} />;
  }

  return (
    <section className="admin__delivery">
      <h3 className="admin__delivery-title">Para entregar</h3>

      <table border="1">
        <caption>Hoje</caption>
        <thead>
          <tr>
            <th>Nº do pedido</th>
            <th>Tipo de refeição</th>
            <th>Pagamento</th>
            <th>Total</th>
            <th>Endereço</th>
            <th>Obs</th>
            <th>Contato</th>
            <th>Nome</th>
            <th>Ingredientes</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {deliveryOrders.map((order) => (
            <tr key={order._id}>
              <td>{order.orderNumber}</td>
              <td>{order.meal}</td>
              <td>{order.payment}</td>
              <td>{order.amount}</td>
              <td>
                {order.addressSnapshot?.address} / {order.addressSnapshot?.number} /{' '}
                {order.addressSnapshot?.complement} / {order.addressSnapshot?.district} /{' '}
                {order.addressSnapshot?.cep}
              </td>
              <td>{order.obs}</td>
              <td>
                {order.customerSnapshot?.email} / {order.customerSnapshot?.tel}
              </td>
              <td>{order.customerSnapshot?.userName}</td>
              <td>
                {order.itemsSnapshot.map((item) => (
                  <ul key={item._id}>
                    <li>{item.productName}</li>
                  </ul>
                ))}
              </td>
              <td>FALSE</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="10">Total de pedidos: {deliveryOrders.length}</td>
          </tr>
        </tfoot>
      </table>
    </section>
  );
}

export default DeliveryAdmin;
