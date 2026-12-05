import useAdmin from '../../../hooks/useAdmin.js';
import { useEffect } from 'react';
import Loader from '../../../../../shared/components/ui/loader/Loader.jsx';
import Toast from '../../../../../shared/components/ui/toast/Toast.jsx';
import Button from '../../../../../shared/components/ui/button/Button.jsx';

function MsgsAdmin() {
  const { getMsgs, msgsLoading, msgsLocalError, msgs } = useAdmin();

  useEffect(() => {
    getMsgs();
  }, [getMsgs]);

  if (msgsLoading) {
    return <Loader className="admin__msgs-loader">Buscando mensagens...</Loader>;
  }

  if (msgsLocalError) {
    return <Toast className="admin__msgs-toast" message={msgsLocalError.message} />;
  }

  return (
    <section className="admin__msgs">
      <h3 className="admin__msgs-title">Para responder</h3>

      <ul className="admin__msgs-list">
        {msgs?.map((msg) => (
          <li key={msg._id}>
            <article className="admin__msgs-card">
              <h3 className="admin__msgs-date">{msg.createdAt}</h3>
              <p className="admin__msgs-user">Nome: {msg.userName}</p>
              <p className="admin__msgs-contact">
                Contato: {msg.method === 'whatsapp' ? msg.whatsapp : msg.email} ({msg.method})
              </p>
              <p className="admin__msgs-message">Mensagem: {msg.message}</p>

              <Button
                className="admin__msgs-button"
                type="button"
                onClick={() => console.log(`Resposta para ${msg.userName}`)}
              >
                Responder
              </Button>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MsgsAdmin;
