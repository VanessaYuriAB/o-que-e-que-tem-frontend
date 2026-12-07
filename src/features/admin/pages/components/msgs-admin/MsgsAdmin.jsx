import useAdmin from '../../../hooks/useAdmin.js';
import { useEffect, useState } from 'react';
import Loader from '../../../../../shared/components/ui/loader/Loader.jsx';
import Toast from '../../../../../shared/components/ui/toast/Toast.jsx';
import Button from '../../../../../shared/components/ui/button/Button.jsx';
import Textarea from '../../../../../shared/components/ui/textarea/Textarea.jsx';

function MsgsAdmin() {
  const [replies, setReplies] = useState({});

  const {
    getMsgs,
    msgsLoading,
    msgsLocalError,
    msgs,
    replyMsg,
    replyLoading,
    replyErrorId,
    replyLocalError,
  } = useAdmin();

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

      {msgs?.length === 0 ? (
        <>
          <p className="admin__msgs-empty">Não há mensagens pendentes.</p>
        </>
      ) : (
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

                <Textarea
                  className="admin__msgs-textarea"
                  name="response-msg"
                  placeholder="Digite a resposta aqui."
                  value={replies[msg._id] || ''}
                  onChange={(e) => {
                    const value = e.target.value;

                    // Regex para textarea, já que não aplica pattern
                    if (/[<>]/.test(value)) {
                      return;
                    }

                    setReplies((prev) => ({
                      ...prev,
                      [msg._id]: value,
                    }));
                  }}
                />

                {replyErrorId === msg._id && (
                  <p className="admin__msgs-error">
                    {replyLocalError?.message || 'Falha ao responder mensagem'}
                  </p>
                )}

                <Button
                  className="admin__msgs-button"
                  type="button"
                  onClick={() => replyMsg({ msg, reply: replies[msg._id] })}
                  disabled={replyLoading === msg._id || !replies[msg._id]?.trim()}
                >
                  {replyLoading === msg._id ? 'Respondendo...' : 'Responder'}
                </Button>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default MsgsAdmin;
