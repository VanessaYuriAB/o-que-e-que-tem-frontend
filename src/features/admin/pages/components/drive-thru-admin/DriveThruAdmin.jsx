import { useOutletContext } from 'react-router-dom';
import useOrdersDerived from '../../../hooks/useOrdersDerived.js';
import DriveThruAdminTables from './components/drive-thru-admin-tables/DriveThruAdminTables.jsx';

function DriveThruAdmin() {
  const orders = useOutletContext();

  const { driveThruOrders } = useOrdersDerived(orders);

  console.log('driveThruOrders', driveThruOrders);

  return (
    <section className="admin__drive">
      <h3 className="admin__drive-title">Para retirar</h3>

      <DriveThruAdminTables driveThruOrders={driveThruOrders} />
    </section>
  );
}

export default DriveThruAdmin;
