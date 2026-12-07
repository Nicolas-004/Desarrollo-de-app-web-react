import React from 'react';

export default function Perfil() {
  return (
    <section
      id="perfil"
      className="text-white py-5 px-3 d-flex align-items-center"
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        minHeight: '88vh',
      }}
    >
      <div className="container py-4">
        <div className="row align-items-center g-5 text-center text-lg-start">
          <div className="col-12 col-lg-4 text-center">
            <div className="position-relative d-inline-block">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80"
                alt="Delio Nicolás Arcila Pérez"
                className="img-fluid rounded-circle shadow-lg"
                style={{
                  width: '250px',
                  height: '250px',
                  objectFit: 'cover',
                  border: '4px solid #3b82f6',
                }}
              />
              <span className="position-absolute bottom-0 end-0 badge rounded-pill bg-success border border-2 border-dark px-3 py-2 shadow">
                <i className="bi bi-check-circle-fill me-1"></i>Disponible
              </span>
            </div>
          </div>

          <div className="col-12 col-lg-8">
            <span className="badge bg-primary bg-opacity-25 text-info border border-info border-opacity-25 px-3 py-2 rounded-pill mb-3 fw-semibold">
              <i className="bi bi-code-square me-2"></i>Estudiante de Ingeniería de Sistemas
            </span>
            <h1 className="display-4 fw-bold mb-2 tracking-tight">
              Delio Nicolás Arcila Pérez
            </h1>
            <h4 className="text-info fw-normal mb-4">
              Desarrollador Web Frontend & Entusiasta de Ingeniería de Software
            </h4>

            <div className="d-flex flex-wrap gap-4 justify-content-center justify-content-lg-start text-light opacity-75 mb-4 fs-6">
              <span>
                <i className="bi bi-geo-alt-fill text-primary me-2"></i>Ocaña, Norte de Santander
              </span>
              <span>
                <i className="bi bi-envelope-fill text-primary me-2"></i>dnarcilap@ufpso.edu.co
              </span>
              <span>
                <i className="bi bi-mortarboard-fill text-primary me-2"></i>UFPSO
              </span>
            </div>

            <p className="lead text-light opacity-90 mb-4" style={{ maxWidth: '700px' }}>
              Apasionado por el desarrollo de aplicaciones web modernas, interfaces intuitivas y arquitectura de software escalable. Enfocado en crear soluciones tecnológicas eficientes utilizando React, JavaScript y Bootstrap.
            </p>

            <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
              <a href="#contacto" className="btn btn-primary btn-lg rounded-3 px-4 fw-semibold shadow">
                <i className="bi bi-send-fill me-2"></i>Enviar Mensaje
              </a>
              <a href="#formacion" className="btn btn-outline-light btn-lg rounded-3 px-4 fw-semibold">
                <i className="bi bi-journal-bookmark me-2"></i>Ver Formación
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}