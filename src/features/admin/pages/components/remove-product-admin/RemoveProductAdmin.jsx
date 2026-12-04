import useAdmin from '../../../hooks/useAdmin.js';
import { useEffect } from 'react';
import Loader from '../../../../../shared/components/ui/loader/Loader.jsx';
import Toast from '../../../../../shared/components/ui/toast/Toast.jsx';
import Button from '../../../../../shared/components/ui/button/Button.jsx';

function RemoveProductAdmin() {
  const { getProducts, productsLoading, productsLocalError, products } = useAdmin();

  useEffect(() => {
    getProducts();
  }, [getProducts]);

  if (productsLoading) {
    return <Loader className="admin__remove-loader">Buscando produtos cadastrados...</Loader>;
  }

  if (productsLocalError) {
    return <Toast className="admin__remove-toast" message={productsLocalError.message} />;
  }

  return (
    <section className="admin__remove">
      <h3 className="admin__remove-title">Remover do cardápio</h3>

      <ul className="admin__remove-list">
        {products.map((item) => {
          return (
            <li className="admin__remove-item" key={item._id}>
              <article className="admin__remove-card">
                <h3 className="admin__remove-product">{item.productName}</h3>
                <p className="admin__remove-qty">Quantidade: {item.qtyAvailable}</p>
                <p className="admin__remove-exp">Validade: {item.availableUntil}</p>
                <p className="admin__remove-partner">Fornecedor: {item.partnerName}</p>

                <Button
                  className="admin__remove-button"
                  onClick={() => console.log(`REMOVER ${item.productName}`)}
                >
                  Deletar {/*{removeLoading ? 'Deletando' : 'Deletar'}*/}
                </Button>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default RemoveProductAdmin;
