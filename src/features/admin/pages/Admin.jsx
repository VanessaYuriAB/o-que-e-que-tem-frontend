import { NavLink, Outlet } from 'react-router-dom';
import useAuthStore from '../../../store/useAuthStore.js';
import styles from './Admin.module.css';
import useAdmin from '../hooks/useAdmin.js';
import { useEffect } from 'react';
import Loader from '../../../shared/components/ui/loader/Loader.jsx';
import Toast from '../../../shared/components/ui/toast/Toast.jsx';

function Admin() {
  const user = useAuthStore((state) => state.user);

  const {
    loadOrders,
    ordersLoading,
    ordersLocalError,
    orders,
    updateOrderStatus,
    updateLoading,
    updateErrorId,
    updateLocalError,
    update,
  } = useAdmin();

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const customClassName = ({ isActive }) =>
    `${styles.admin__link} nav__link link-to-button ${isActive ? styles['admin__link_active'] : ''}`;

  if (ordersLoading) {
    return <Loader className={styles['admin__loader']} />;
  }

  if (ordersLocalError) {
    return <Toast className={styles['admin__toast']} message={ordersLocalError.message} />;
  }

  return (
    <section className={`${styles.admin} ${styles.content__admin}`}>
      <div className={styles.admin__box}>
        <h1 className={styles.admin__title}>Olá, admin {user.userName}!</h1>
        <h2 className={styles.admin__subtitle}>
          Aqui está o seu painel administrativo para gerenciamento desta super cozinha.
        </h2>
      </div>

      <nav className={styles.admin__nav} aria-label="Ações do perfil.">
        <ul className={`${styles.admin__list} nav__list`}>
          <li className={styles.admin__item}>
            <NavLink className={customClassName} to="delivery-admin">
              Pedidos delivery
            </NavLink>
          </li>
          <li className={styles.admin__item}>
            <NavLink className={customClassName} to="drive-thru-admin">
              Pedidos drive-thru
            </NavLink>
          </li>
          <li className={styles.admin__item}>
            <NavLink className={customClassName} to="msgs-admin">
              Mensagens de clientes
            </NavLink>
          </li>
          <li className={styles.admin__item}>
            <NavLink className={customClassName} to="add-product-admin">
              Adicionar produto
            </NavLink>
          </li>
          <li className={styles.admin__item}>
            <NavLink className={customClassName} to="remove-product-admin">
              Remover produto
            </NavLink>
          </li>
        </ul>
      </nav>

      <Outlet
        context={{
          orders,
          updateOrderStatus,
          updateLoading,
          updateErrorId,
          updateLocalError,
          update,
        }}
      />
    </section>
  );
}

export default Admin;
