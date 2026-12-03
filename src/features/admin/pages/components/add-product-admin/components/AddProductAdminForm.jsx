import Input from '../../../../../../shared/components/ui/input/Input.jsx';
import Button from '../../../../../../shared/components/ui/button/Button.jsx';
import { useState } from 'react';
import useAdmin from '../../../../hooks/useAdmin.js';
import Loader from '../../../../../../shared/components/ui/loader/Loader.jsx';
import Toast from '../../../../../../shared/components/ui/toast/Toast.jsx';

function AddProductAdminForm() {
  const [formData, setFormData] = useState({
    productName: '',
    category: '',
    qtyAvailable: '',
    partnerName: '',
    availableUntil: '',
  });

  const { registerProductMenu, addLoading, addSuccess, addLocalError } = useAdmin();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNewProduct = async (data) => {
    const result = await registerProductMenu(data);

    if (result.success === true) {
      setFormData({
        productName: '',
        category: '',
        qtyAvailable: '',
        partnerName: '',
        availableUntil: '',
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    handleNewProduct({
      ...formData,
      qtyAvailable: Number(formData.qtyAvailable),
    }); // pq o <input type="number"> retorna string
  };

  return (
    <form
      className="add-form admin__add-form"
      name="add-product"
      onSubmit={handleSubmit} /*noValidate*/
    >
      <fieldset className="add-form__field">
        <legend className="add-form__legend">Novo ingrediente</legend>
        <div className="add-form__input-box">
          <label className="add-form__label" htmlFor="productName">
            Nome:
          </label>
          <Input
            className="add-form__input"
            type="text"
            id="productName"
            name="productName"
            pattern="^[^<>]+$" /* bloqueia os caracteres < e > */
            title="Não são permitidos '<' e '>'."
            placeholder="Qual o novo ingrediente?"
            value={formData.productName}
            onChange={handleChange}
            autoFocus
            required
          />
        </div>
        <div className="add-form__input-box">
          <label className="add-form__label" htmlFor="category">
            Categoria:
          </label>
          <select
            className="add-form__select"
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option className="add-form__option" value="" disabled>
              Selecione uma opção
            </option>
            <option className="add-form__option" value="carboidratos">
              Carboidratos
            </option>
            <option className="add-form__option" value="verduras-legumes">
              Verduras e legumes
            </option>
            <option className="add-form__option" value="leites-derivados">
              Leites e derivados
            </option>
            <option className="add-form__option" value="carnes-ovos-peixes">
              Carnes, ovos e peixes
            </option>
            <option className="add-form__option" value="leguminosas-oleaginosas">
              Leguminosas e oleaginosas
            </option>
            <option className="add-form__option" value="oleos-gorduras">
              Óleos e gorduras
            </option>
            <option className="add-form__option" value="acucares-doces">
              Açúcares e doces
            </option>
          </select>
        </div>
        <div className="add-form__input-box">
          <label className="add-form__label" htmlFor="qtyAvailable">
            Quantidade:
          </label>
          <Input
            className="add-form__input"
            type="number"
            id="qtyAvailable"
            name="qtyAvailable"
            min="0"
            placeholder="Apenas números"
            value={formData.qtyAvailable}
            onChange={handleChange}
            required
          />
        </div>
        <div className="add-form__input-box">
          <label className="add-form__label" htmlFor="partnerName">
            Mercado:
          </label>
          <Input
            className="add-form__input"
            type="text"
            id="partnerName"
            name="partnerName"
            pattern="^[^<>]+$" /* bloqueia os caracteres < e > */
            title="Não são permitidos '<' e '>'."
            placeholder="Qual o fornecedor?"
            value={formData.partnerName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="add-form__input-box">
          <label className="add-form__label" htmlFor="availableUntil">
            Data de validade
          </label>
          <Input
            className="add-form__input"
            type="date"
            id="availableUntil"
            name="availableUntil"
            placeholder=""
            value={formData.availableUntil}
            onChange={handleChange}
            required
          />
        </div>
      </fieldset>

      {addLoading && (
        <Loader className="add-form__loader">Enviando dados do novo produto...</Loader>
      )}

      {addSuccess && (
        <Toast
          className="add-form__toast"
          message={`Produto ${addSuccess} cadastrado com sucesso!`}
        />
      )}

      {addLocalError && <Toast className="add-form__toast" message={addLocalError.message} />}

      <Button className="add-form__button" type="submit">
        Enviar
      </Button>
    </form>
  );
}

export default AddProductAdminForm;
