import React from 'react';

export default function Footer() {
  return (
    <footer
      id="footer"
      className="text-white py-5 px-3"
      style={{ backgroundColor: '#0f172a', borderTop: '1px solid rgba(255,255,255,0.08)' }}
    >
      <div className="container">
        <div className="row g-4 align-items-center text-center text-md-start">
          <div className="col-12 col-md-6">
            <h5 className="fw-bold text-white mb-2">Delio Nicolás Arcila Pérez</h5>
            <p className="text-light opacity-75 small mb-0">
              Ingeniería de Sistemas — Universidad Francisco de Paula Santander Ocaña
            </p>
          </div>

          <div className="col-12 col-md-6 text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3 mb-3 fs-4">
              <a
                href="https://github.com/Nicolas-004"
                target="_blank"
                rel="noreferrer"
                className="text-light opacity-75"
                aria-label="GitHub"
              >
                <i className="bi bi-github"></i>
              </a>
              <a
                href="mailto:dnarcilap@ufpso.edu.co"
                className="text-info"
                aria-label="Correo"
              >
                <i className="bi bi-envelope-fill"></i>
              </a>
            </div>
            <p className="small text-light opacity-50 mb-0">
              © 2026 Delio Nicolás Arcila Pérez · Desarrollado con React & Bootstrap
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}