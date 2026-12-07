import React from 'react';

export default function Formacion() {
  return (
    <section id="formacion" className="py-5 px-3 bg-white border-top border-bottom">
      <div className="container py-4">
        <div className="text-center mb-5">
          <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-2 fw-semibold">
            Trayectoria Educativa
          </span>
          <h2 className="display-6 fw-bold text-dark">Formación Académica</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '620px' }}>
            Estudios universitarios y certificaciones complementarias en desarrollo de software.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-12 col-md-4">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-3" style={{ backgroundColor: '#f8fafc' }}>
              <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="badge bg-primary rounded-pill px-3 py-2">Pregrado</span>
                  <span className="text-muted small fw-semibold">En Curso</span>
                </div>
                <h5 className="fw-bold text-dark mb-2">Ingeniería de Sistemas</h5>
                <h6 className="text-primary fw-semibold mb-3">
                  Universidad Francisco de Paula Santander Ocaña
                </h6>
                <p className="text-secondary small flex-grow-1">
                  Formación integral en desarrollo de software, estructuras de datos, bases de datos, redes y gestión de proyectos tecnológicos.
                </p>
                <div className="pt-3 border-top mt-2">
                  <span className="badge bg-success-subtle text-success">
                    <i className="bi bi-mortarboard me-1"></i>Estudiante Activo
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-3" style={{ backgroundColor: '#f8fafc' }}>
              <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="badge bg-dark rounded-pill px-3 py-2">Desarrollo Web</span>
                  <span className="text-muted small fw-semibold">2026</span>
                </div>
                <h5 className="fw-bold text-dark mb-2">Aplicaciones Web con React & Bootstrap</h5>
                <h6 className="text-primary fw-semibold mb-3">
                  Formación Práctica Universitaria
                </h6>
                <p className="text-secondary small flex-grow-1">
                  Construcción de interfaces modulares mediante componentes funcionales, Hooks, consumo de servicios externos (EmailJS) y diseño responsivo.
                </p>
                <div className="pt-3 border-top mt-2">
                  <span className="badge bg-primary-subtle text-primary">
                    <i className="bi bi-patch-check-fill me-1"></i>Completado
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card h-100 border-0 shadow-sm rounded-4 p-3" style={{ backgroundColor: '#f8fafc' }}>
              <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="badge bg-secondary rounded-pill px-3 py-2">DevOps & Cloud</span>
                  <span className="text-muted small fw-semibold">2026</span>
                </div>
                <h5 className="fw-bold text-dark mb-2">Git, GitHub y Despliegue en Firebase</h5>
                <h6 className="text-primary fw-semibold mb-3">
                  Certificación Complementaria
                </h6>
                <p className="text-secondary small flex-grow-1">
                  Control de versiones iterativo, gestión de repositorios remotos, variables de entorno y publicación de aplicaciones en Firebase Hosting.
                </p>
                <div className="pt-3 border-top mt-2">
                  <span className="badge bg-primary-subtle text-primary">
                    <i className="bi bi-patch-check-fill me-1"></i>Completado
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}