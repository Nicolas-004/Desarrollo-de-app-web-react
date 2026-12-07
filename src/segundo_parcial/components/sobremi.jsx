import React from 'react';

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="py-5 px-3" style={{ backgroundColor: '#f8fafc' }}>
      <div className="container py-4">
        <div className="text-center mb-5">
          <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-2 fw-semibold">
            Perfil Profesional
          </span>
          <h2 className="display-6 fw-bold text-dark">Sobre Mí</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '620px' }}>
            Conoce mis metas profesionales, enfoque de trabajo y las áreas tecnológicas que impulsan mi crecimiento.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
              <div className="card-body">
                <div className="d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-10 text-primary rounded-3 p-3 mb-3">
                  <i className="bi bi-bullseye fs-3"></i>
                </div>
                <h4 className="fw-bold text-dark mb-3">Objetivos Laborales</h4>
                <p className="text-secondary lh-lg mb-0">
                  Busco integrarme a equipos de desarrollo de software donde pueda aplicar mis conocimientos en Ingeniería de Sistemas para diseñar, construir y optimizar aplicaciones web centradas en el usuario. Mi objetivo es aportar soluciones limpias y seguir evolucionando hacia el desarrollo Full Stack.
                </p>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
              <div className="card-body">
                <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 text-success rounded-3 p-3 mb-3">
                  <i className="bi bi-stars fs-3"></i>
                </div>
                <h4 className="fw-bold text-dark mb-3">Fortalezas e Intereses</h4>
                <ul className="list-unstyled text-secondary mb-0 d-flex flex-column gap-3">
                  <li className="d-flex align-items-start gap-2">
                    <i className="bi bi-check2-circle text-success fs-5 mt-1"></i>
                    <span><strong>Aprendizaje continuo:</strong> Rápida adaptación a nuevos frameworks, herramientas y metodologías ágiles.</span>
                  </li>
                  <li className="d-flex align-items-start gap-2">
                    <i className="bi bi-check2-circle text-success fs-5 mt-1"></i>
                    <span><strong>Resolución analítica:</strong> Enfoque estructurado para depurar errores y optimizar flujos de trabajo.</span>
                  </li>
                  <li className="d-flex align-items-start gap-2">
                    <i className="bi bi-lightbulb text-primary fs-5 mt-1"></i>
                    <span><strong>Intereses:</strong> Desarrollo Frontend con React, diseño UI/UX responsivo, control de versiones con Git y despliegue en la nube.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}