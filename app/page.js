export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <span className="badge">Papelería & regalos</span>
        <h1>Papelería Mago’s</h1>
        <p className="subtitle">
          Útiles, copias e impresiones para escuela y oficina en un solo lugar.
        </p>
        <p className="hero-notes">
          Te ayudamos con tareas de último minuto, materiales creativos y
          detalles para regalar.
        </p>
        <div className="cta">
          <a className="btn" href="tel:2288140296">Llámanos</a>
          <a
            className="btn wa"
            href="https://wa.me/2288140296"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <a className="btn ghost" href="#ubicacion">Ver ubicación</a>
        </div>
        <div className="highlights grid grid-3">
          <div className="highlight">
            <strong>Copias e impresión</strong>
            <span>Documentos, tareas y trabajos escolares.</span>
          </div>
          <div className="highlight">
            <strong>Útiles completos</strong>
            <span>Cuadernos, plumas, folders y más.</span>
          </div>
          <div className="highlight">
            <strong>Regalos y detalles</strong>
            <span>Tarjetas, listones y artículos creativos.</span>
          </div>
        </div>
      </header>

      <section className="section" id="servicios">
        <h2>Servicios</h2>
        <div className="grid grid-3">
          <div className="panel">
            <h3>Copias e impresiones</h3>
            <p>Blanco y negro o color con buena calidad.</p>
          </div>
          <div className="panel">
            <h3>Engargolado y laminado</h3>
            <p>Presenta tus trabajos con un acabado profesional.</p>
          </div>
          <div className="panel">
            <h3>Material escolar</h3>
            <p>Surtido para primaria, secundaria y oficina.</p>
          </div>
        </div>
      </section>

      <section className="section" id="beneficios">
        <h2>Beneficios</h2>
        <div className="grid grid-3">
          <div className="panel">
            <h3>Rápido y práctico</h3>
            <p>Resolvemos tus pendientes en minutos.</p>
          </div>
          <div className="panel">
            <h3>Precios accesibles</h3>
            <p>Opciones para todo tipo de presupuesto.</p>
          </div>
          <div className="panel">
            <h3>Atención amable</h3>
            <p>Te orientamos para elegir lo que necesitas.</p>
          </div>
        </div>
      </section>

      <section className="section" id="testimonios">
        <h2>Testimonios</h2>
        <div className="grid grid-2">
          <blockquote className="quote">
            “Siempre encuentro lo que piden en la escuela.”
            <span>— Karla, mamá de familia</span>
          </blockquote>
          <blockquote className="quote">
            “Imprimen rápido y con buena calidad.”
            <span>— Luis, estudiante</span>
          </blockquote>
        </div>
      </section>

      <section className="section" id="horarios">
        <h2>Horario</h2>
        <div className="panel">
          <p>🕘 Lunes a Sábado: 8:00 am – 7:00 pm</p>
          <p>🕘 Domingo: 9:00 am – 2:00 pm</p>
          <p className="muted">(Horario sujeto a cambios, confírmalo antes de ir)</p>
        </div>
      </section>

      <section className="section" id="ubicacion">
        <h2>Ubicación y contacto</h2>
        <div className="location-card grid grid-2">
          <div>
            <p>
              📍 Constituyentes de 1857 103, Azteca, 91183 Xalapa-Enríquez, Ver.
            </p>
            <ul>
              <li><strong>Teléfono:</strong> 228 814 0296</li>
              <li><strong>WhatsApp:</strong> 2288140296</li>
            </ul>
          </div>
          <div>
            <p>
              Estamos en la colonia Azteca, ideal para resolver compras de último
              minuto y tareas escolares.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="cta-banner">
          <div>
            <h3>¿Necesitas copias hoy mismo?</h3>
            <p>Escríbenos y prepara tus archivos con tiempo.</p>
          </div>
          <div className="cta">
            <a className="btn" href="tel:2288140296">Llamar</a>
            <a
              className="btn wa"
              href="https://wa.me/2288140296"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>Hecho con cariño en Xalapa. ¡Te esperamos!</p>
      </footer>
    </main>
  );
}
