export function RntProcess() {
  return (
    <section id="proceso">
      <span className="gh" aria-hidden="true">03</span>
      <div className="w">
        <p className="lb">03 — Proceso</p>
        <h2>De la planilla al recorrido</h2>
        <p className="lead" style={{ marginTop: "24px" }}>Lideré el diseño: organicé las entrevistas, saqué los insights, armé los user flows y las maquetas en baja y en alta, y trabajé con análisis, producto y desarrollo.</p>
        <div className="st" style={{ marginTop: "52px" }}>
          <header>
            <h3>Escuchar a quienes inspeccionan</h3>
            <span className="tag">Entrevistas</span>
          </header>
          <p>Hablé con las inspectoras por Meet y les pregunté por sus puntos de dolor. A partir de sus respuestas armé la propuesta.</p>
        </div>
        <div className="st">
          <header>
            <h3>Ordenar requisitos incompletos</h3>
            <span className="tag">Arquitectura</span>
          </header>
          <p>Los formularios que recibimos estaban incompletos. Después el ministerio pidió sumar higiene, medio ambiente y redes sociales.</p>
          <p>Los usuarios estaban acostumbrados a las secciones de las planillas y no quisieron cambiarlas. Las mantuve y establecí un orden para toda la información dentro de la app.</p>
        </div>
        <div className="st">
          <header>
            <h3>Rediseñar el recorrido completo</h3>
            <span className="tag">Flujo</span>
          </header>
          <p>Repartí el trabajo entre dos herramientas. Cuando se valida el pago en la web, la inspección pasa directo a la app. Al terminar la visita, vuelve a la web para el dictamen.</p>
          <div className="flow">
            <h4>Antes, en papel</h4>
            <div>
              <b>Planilla</b>
              Un formulario por rubro
            </div>
            <div>
              <b>Impresión</b>
              Si no se puede, cambia el día
            </div>
            <div>
              <b>Visita a mano</b>
              Puede llevar un día
            </div>
            <div className="l">
              <b>Segunda carga</b>
              Los mismos datos, en la oficina
            </div>
            <h4>Ahora, con la app</h4>
            <div className="n">
              <b>Pago validado</b>
              La inspección llega a la app
            </div>
            <div className="n">
              <b>Asignación</b>
              Cada inspectora elige las suyas
            </div>
            <div className="on">
              <b>Visita con la app</b>
              Datos, fotos y firmas
            </div>
            <div className="n l">
              <b>Dictamen en la web</b>
              Con los datos ya cargados
            </div>
          </div>
        </div>
        <div className="st">
          <header>
            <h3>De baja a alta</h3>
            <span className="tag">Maquetas</span>
          </header>
          <p>Con el user flow definido, hice maquetas en baja para ordenar los pasos y después las pasé a alta. En el camino hablé con análisis, producto y desarrollo.</p>
        </div>
        <div className="st">
          <header>
            <h3>Bajar cada cambio al equipo</h3>
            <span className="tag">Liderazgo</span>
          </header>
          <p>
            {"Definí qué había que cambiar en cada flujo y se lo bajé a "}
            <a href="https://maruconte.com/" target="_blank" rel="noopener">Maria Eugenia Conte</a>
            , que ejecutó los requerimientos.
          </p>
          <p>Un ejemplo: la evidencia fotográfica se carga una vez para toda la inspección, no sección por sección.</p>
          <p>
            {"Más adelante, "}
            <a href="https://www.linkedin.com/in/valeria-soria-unlp/" target="_blank" rel="noopener">Valeria Soria</a>
            , la analista, se encargó de relevar la información de todo el proceso del RNT.
          </p>
        </div>
      </div>
    </section>
  );
}
