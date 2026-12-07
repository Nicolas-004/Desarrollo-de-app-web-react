import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

export default function Contacto() {
  const form = useRef();
  const [status, setStatus] = useState({ type: '', message: '' });
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', message: '' });

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      )
      .then(
        () => {
          setStatus({
            type: 'success',
            message: '¡Mensaje enviado con éxito! Me pondré en contacto contigo pronto.',
          });
          setSending(false);
          form.current.reset();
        },
        (error) => {
          setStatus({
            type: 'danger',
            message: 'Ocurrió un error al enviar el mensaje. Intenta nuevamente.',
          });
          setSending(false);
          console.error('Error EmailJS:', error.text);
        }
      );
  };

  return (
    <section id="contacto" className="py-5 px-3 bg-white border-top">
      <div className="container">
        <div className="text-center mb-5">
          <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-2 fw-semibold">
            Contacto Directo
          </span>
          <h2 className="display-6 fw-bold text-dark">Envíame un Mensaje</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            ¿Tienes alguna propuesta laboral, proyecto o consulta? Completa el formulario y te responderé directamente a tu correo.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5">
              {status.message && (
                <div className={`alert alert-${status.type} d-flex align-items-center gap-2`} role="alert">
                  <i className={`bi ${status.type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'}`}></i>
                  <div>{status.message}</div>
                </div>
              )}

              <form ref={form} onSubmit={sendEmail}>
                <div className="mb-3">
                  <label htmlFor="user_name" className="form-label fw-semibold text-secondary">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    name="user_name"
                    id="user_name"
                    className="form-control form-control-lg bg-light border-0"
                    placeholder="Tu nombre"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="user_email" className="form-label fw-semibold text-secondary">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    name="user_email"
                    id="user_email"
                    className="form-control form-control-lg bg-light border-0"
                    placeholder="nombre@ejemplo.com"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="form-label fw-semibold text-secondary">
                    Mensaje
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows="4"
                    className="form-control form-control-lg bg-light border-0"
                    placeholder="Escribe tu mensaje aquí..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="btn btn-primary btn-lg w-100 fw-semibold rounded-3 shadow-sm d-flex align-items-center justify-content-center gap-2"
                >
                  {sending ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-send-fill"></i> Enviar Mensaje
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}