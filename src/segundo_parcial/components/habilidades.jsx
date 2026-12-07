import React from 'react';

export default function Habilidades() {
  const techSkills = [
    { name: 'React JS & Vite', level: 85, color: 'bg-primary' },
    { name: 'Bootstrap 5 & Diseño Responsivo', level: 90, color: 'bg-info' },
    { name: 'JavaScript (ES6+)', level: 80, color: 'bg-success' },
    { name: 'Git, GitHub & Firebase Hosting', level: 85, color: 'bg-dark' },
  ];

  const softSkills = [
    { name: 'Trabajo en Equipo', icon: 'bi-people-fill' },
    { name: 'Resolución de Problemas', icon: 'bi-puzzle-fill' },
    { name: 'Comunicación Asertiva', icon: 'bi-chat-dots-fill' },
    { name: 'Adaptabilidad', icon: 'bi-arrow-repeat' },
    { name: 'Gestión del Tiempo', icon: 'bi-clock-fill' },
    { name: 'Pensamiento Crítico', icon: 'bi-cpu-fill' },
  ];

  return (
    <section id="habilidades" className="py-5 px-3" style={{ backgroundColor: '#f8fafc' }}>
      <div className="container py-4">
        <div className="text-center mb-5">
          <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-2 fw-semibold">
            Stack & Competencias
          </span>
          <h2 className="display-6 fw-bold text-dark">Habilidades</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '620px' }}>
            Herramientas tecnológicas y competencias interpersonales aplicadas en cada proyecto.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
              <h5 className="fw-bold text-dark mb-4 d-flex align-items-center gap-2">
                <i className="bi bi-code-slash text-primary fs-4"></i>
                Habilidades Técnicas
              </h5>

              <div className="d-flex flex-column gap-4">
                {techSkills.map((skill, index) => (
                  <div key={index}>
                    <div className="d-flex justify-content-between mb-2">
                      <span className="fw-semibold text-dark">{skill.name}</span>
                      <span className="badge bg-light text-dark border">{skill.level}%</span>
                    </div>
                    <div className="progress rounded-pill" style={{ height: '8px', backgroundColor: '#e2e8f0' }}>
                      <div
                        className={`progress-bar ${skill.color} rounded-pill`}
                        role="progressbar"
                        style={{ width: `${skill.level}%` }}
                        aria-valuenow={skill.level}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
              <h5 className="fw-bold text-dark mb-4 d-flex align-items-center gap-2">
                <i className="bi bi-person-check-fill text-success fs-4"></i>
                Habilidades Blandas
              </h5>

              <div className="row g-3">
                {softSkills.map((skill, index) => (
                  <div className="col-12 col-sm-6" key={index}>
                    <div className="p-3 rounded-3 border bg-light d-flex align-items-center gap-3 h-100">
                      <i className={`bi ${skill.icon} text-primary fs-5`}></i>
                      <span className="fw-medium text-dark">{skill.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}