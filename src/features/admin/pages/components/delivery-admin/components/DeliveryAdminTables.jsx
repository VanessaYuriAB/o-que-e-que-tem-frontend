import PropTypes from 'prop-types';
import { useOutletContext } from 'react-router-dom';
import Button from '../../../../../../shared/components/ui/button/Button.jsx';

function DeliveryAdminTables({ deliveryOrders }) {
  const { updateOrderStatus, updateLoading, updateErrorId, updateLocalError } = useOutletContext();

  const today = new Date();

  const tomorrow = new Date(today); // cópia
  tomorrow.setDate(tomorrow.getDate() + 1);

  const todayAllOrdersTypes = deliveryOrders.filter(
    (order) =>
      order.createdAt?.split('T')[0] === today.toISOString().split('T')[0] ||
      order.day?.split('T')[0] === today.toISOString().split('T')[0]
  );

  const tomorrowAllOrdersTypes = deliveryOrders.filter(
    (order) =>
      order.createdAt?.split('T')[0] === tomorrow.toISOString().split('T')[0] ||
      order.day?.split('T')[0] === tomorrow.toISOString().split('T')[0]
  );

  const totalAmountToday = todayAllOrdersTypes.reduce((acc, order) => acc + (order.amount ?? 0), 0);

  const totalAmountTomorrow = tomorrowAllOrdersTypes.reduce(
    (acc, order) => acc + (order.amount ?? 0),
    0
  );

  const confirmStatus = async (order) => {
    const confirmed = window.confirm('Confirmar entrega deste pedido?');

    if (!confirmed) return;

    await updateOrderStatus(order);
  };

  return (
    <div className="tables admin__delivery-tables">
      <table className="tables__table" border="1">
        <caption className="tables__caption">Hoje ({today.toLocaleDateString('pt-BR')})</caption>
        <thead className="tables__thead">
          <tr className="tables__tr">
            <th className="tables__th">Nº do pedido</th>
            <th className="tables__th">Tipo de refeição</th>
            <th className="tables__th">R$ / Pagamento</th>
            <th className="tables__th">Horário</th>
            <th className="tables__th">Endereço</th>
            <th className="tables__th">Obs</th>
            <th className="tables__th">Contato</th>
            <th className="tables__th">Nome</th>
            <th className="tables__th">Ingredientes</th>
            <th className="tables__th">Status</th>
          </tr>
        </thead>
        <tbody className="tables__tbody">
          {todayAllOrdersTypes?.map((order) => (
            <tr className="tables__tr" key={order._id}>
              <td className="tables__td">{order.orderNumber}</td>
              <td className="tables__td">{order.meal}</td>
              <td className="tables__td">
                {order.amount ? `${order.amount} / ${order.payment}` : '-'}
              </td>
              <td className="tables__td">
                {order.orderNumber.startsWith('S')
                  ? order.time
                  : order.createdAt
                    ? new Date(order.createdAt).toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    : '-'}
              </td>
              <td className="tables__td">
                <p className="tables__td-item">
                  {order.addressSnapshot?.address} / {order.addressSnapshot?.number} /{' '}
                  {order.addressSnapshot?.complement}
                </p>
                <p className="tables__td-item">
                  {order.addressSnapshot?.district} / {order.addressSnapshot?.cep}
                </p>
              </td>
              <td className="tables__td">{order.obs ? order.obs : '-'}</td>
              <td className="tables__td">
                <p className="tables__td-item">{order.customerSnapshot?.tel}</p>
                <p className="tables__td-item">{order.customerSnapshot?.email}</p>
              </td>
              <td className="tables__td">{order.customerSnapshot?.userName}</td>
              <td className="tables__td">
                {order.itemsSnapshot.map((item) => (
                  <ul key={item._id}>
                    <li>{item.productName}</li>
                  </ul>
                ))}
              </td>
              <td className="tables__td">
                {order.status === 'pendente' ? (
                  <Button
                    className="tables__status-button"
                    type="button"
                    onClick={() => confirmStatus(order)}
                    disabled={updateLoading === order._id}
                  >
                    {updateLoading === order._id ? 'Confirmando...' : `${order.status}`}
                  </Button>
                ) : (
                  `${order.status}`
                )}

                {updateErrorId === order._id && (
                  <p className="tables__error">
                    {updateLocalError?.message || 'Falha ao atualizar'}
                  </p>
                )}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot className="tables__tfoot">
          <tr className="tables__tr">
            <td className="tables__td" colSpan="6">
              Total de pedidos: {todayAllOrdersTypes?.length}
            </td>
            <td className="tables__td" colSpan="4">
              Total de avulsos: R$ {totalAmountToday}
            </td>
          </tr>
        </tfoot>
      </table>

      <table className="tables__table" border="1">
        <caption className="tables__caption">
          Amanhã ({tomorrow.toLocaleDateString('pt-BR')})
        </caption>
        <thead className="tables__thead">
          <tr className="tables__tr">
            <th className="tables__th">Nº do pedido</th>
            <th className="tables__th">Tipo de refeição</th>
            <th className="tables__th">R$ / Pagamento</th>
            <th className="tables__th">Horário</th>
            <th className="tables__th">Endereço</th>
            <th className="tables__th">Obs</th>
            <th className="tables__th">Contato</th>
            <th className="tables__th">Nome</th>
            <th className="tables__th">Ingredientes</th>
            <th className="tables__th">Status</th>
          </tr>
        </thead>
        <tbody className="tables__tbody">
          {tomorrowAllOrdersTypes?.map((order) => (
            <tr className="tables__tr" key={order._id}>
              <td className="tables__td">{order.orderNumber}</td>
              <td className="tables__td">{order.meal}</td>
              <td className="tables__td">
                {order.amount ? `${order.amount} / ${order.payment}` : '-'}
              </td>
              <td className="tables__td">
                {order.orderNumber.startsWith('S')
                  ? order.time
                  : order.createdAt
                    ? new Date(order.createdAt).toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    : '-'}
              </td>
              <td className="tables__td">
                <p className="tables__td-item">
                  {order.addressSnapshot?.address} / {order.addressSnapshot?.number} /{' '}
                  {order.addressSnapshot?.complement}
                </p>
                <p className="tables__td-item">
                  {order.addressSnapshot?.district} / {order.addressSnapshot?.cep}
                </p>
              </td>
              <td className="tables__td">{order.obs ? order.obs : '-'}</td>
              <td className="tables__td">
                <p className="tables__td-item">{order.customerSnapshot?.tel}</p>
                <p className="tables__td-item">{order.customerSnapshot?.email}</p>
              </td>
              <td className="tables__td">{order.customerSnapshot?.userName}</td>
              <td className="tables__td">
                {order.itemsSnapshot.map((item) => (
                  <ul key={item._id}>
                    <li>{item.productName}</li>
                  </ul>
                ))}
              </td>
              <td className="tables__td">
                {order.status === 'pendente' ? (
                  <Button
                    className="tables__status-button"
                    type="button"
                    onClick={() => confirmStatus(order)}
                    disabled={updateLoading === order._id}
                  >
                    {updateLoading === order._id ? 'Confirmando...' : `${order.status}`}
                  </Button>
                ) : (
                  `${order.status}`
                )}

                {updateErrorId === order._id && (
                  <p className="tables__error">
                    {updateLocalError?.message || 'Falha ao atualizar'}
                  </p>
                )}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot className="tables__tfoot">
          <tr className="tables__tr">
            <td className="tables__td" colSpan="6">
              Total de pedidos: {tomorrowAllOrdersTypes?.length}
            </td>
            <td className="tables__td" colSpan="4">
              Total de avulsos: R$ {totalAmountTomorrow}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

DeliveryAdminTables.propTypes = {
  deliveryOrders: PropTypes.array.isRequired,
};

export default DeliveryAdminTables;
