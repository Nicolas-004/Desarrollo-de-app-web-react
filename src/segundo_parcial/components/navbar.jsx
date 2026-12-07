import React from 'react';

export default function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark px-4 py-3 shadow-sm sticky-top"
      style={{ backgroundColor: '#0f172a', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
    >
      <div className="container">
        <a className="navbar-brand fw-bold d-flex align-items-center gap-2 fs-4 text-white" href="#perfil">
          <span className="bg-primary text-white rounded-3 px-2 py-1 fs-5 fw-bolder">NA</span>
          <span>Nicolás Arcila</span>
        </a>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-lg-3 align-items-lg-center mt-3 mt-lg-0">
            <li className="nav-item">
              <a className="nav-link text-light fw-medium px-2" href="#perfil">Perfil</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light fw-medium px-2" href="#sobre-mi">Sobre Mí</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light fw-medium px-2" href="#formacion">Formación</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light fw-medium px-2" href="#habilidades">Habilidades</a>
            </li>
            <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
              <a className="btn btn-primary rounded-pill px-4 fw-semibold shadow-sm" href="#contacto">
                Contáctame
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}