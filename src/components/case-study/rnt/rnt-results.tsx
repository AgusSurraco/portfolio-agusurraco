import Image from "next/image";

export function RntResults() {
  return (
    <section id="resultado">
      <span className="gh" aria-hidden="true">05</span>
      <div className="w">
        <p className="lb">05 — Resultado</p>
        <h2>Todo el trámite, en un solo sistema</h2>
        <p className="lead" style={{ marginTop: "24px" }}>La inspección era una parte. Automaticé el proceso completo, desde que la empresa se inscribe hasta que recibe su certificado. La app ya está en uso.</p>
        <div className="flow f5">
          <div className="n">
            <b>Inscripción</b>
            La empresa inicia el trámite
          </div>
          <div className="n">
            <b>Ida y vuelta</b>
            Entre la empresa y el RNT
          </div>
          <div className="on">
            <b>Inspección</b>
            Se carga una sola vez, en el lugar
          </div>
          <div className="n">
            <b>Aprobación</b>
            Con los datos de la visita
          </div>
          <div className="n l">
            <b>Certificado RNT</b>
            Cierra el trámite
          </div>
        </div>
        <h3 className="est">Impacto esperado</h3>
        <p className="lead" style={{ marginTop: "12px" }}>No tengo mediciones posteriores al lanzamiento. Estas cifras son estimaciones mías.</p>
        <ul className="nums">
          <li>
            <b>~6</b>
            <span>inspecciones por semana</span>
            <small>por inspectora; antes, 5 como máximo</small>
          </li>
          <li>
            <b>30 min</b>
            <span>menos de transcripción</span>
            <small>por inspección, al no repetir la carga en la oficina</small>
          </li>
        </ul>
        <p className="note">
          <strong>Cómo lo estimé.</strong>
          {" Busqué organismos que también reemplazaron el papel por una app. "}
          <a href="https://www.route-fifty.com/management/2018/03/environmental-inspectors-find-mobile-app-to-be-a-force-multiplier/298731/?oref=rf-next-story">Pensilvania</a>
          {" hizo un 11,5 % más de inspecciones el año del lanzamiento, y "}
          <a href="https://www.esri.com/en-us/landing-page/industry/health-and-human-services/2019/prince-george-s-county-case-study">{"Prince\u00a0George’s\u00a0County"}</a>
          {", un 65 % más por día, según el proveedor. Tomé el aumento más prudente. Los 30 minutos son lo que llevaba transcribir cada planilla en Prince\u00a0George’s\u00a0County. Son casos de otros países y otros rubros."}
        </p>
        <table>
          <thead>
            <tr>
              <th>Antes</th>
              <th>Lo que espero con la app</th>
              <th>Cómo lo mediría</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-l="Antes">Una visita podía llevar un día</td>
              <td data-l="Espero">Visitas más cortas, para agrupar varias de una misma zona</td>
              <td data-l="Lo mediría con">Duración de cada visita</td>
            </tr>
            <tr>
              <td data-l="Antes">Visitas reprogramadas por no poder imprimir</td>
              <td data-l="Espero">Ninguna por ese motivo</td>
              <td data-l="Lo mediría con">Motivos de reprogramación</td>
            </tr>
            <tr>
              <td data-l="Antes">Respuestas en papel</td>
              <td data-l="Espero">Datos estructurados, base para estadísticas</td>
              <td data-l="Lo mediría con">Reportes que el ministerio puede armar</td>
            </tr>
          </tbody>
        </table>
        <div className="two" style={{ marginTop: "96px" }}>
          <div className="tx">
            <h2 style={{ fontSize: "clamp(30px,4vw,40px)" }}>Innovar dentro de los costos y los tiempos</h2>
            <p>Se nos ocurren ideas innovadoras, pero en un proyecto gubernamental esas ideas tienen que acomodarse a los costos y los tiempos de producción.</p>
          </div>
          <div>
            <p className="lb" style={{ marginBottom: "20px" }}>Qué haría a continuación</p>
            <div className="le">
              <p>Medir cuánto lleva una inspección real con la app y compararlo con el papel.</p>
            </div>
            <div className="le">
              <p>Llevar a la app el orden alfabético en los listados, como los servicios, para encontrar cada opción más rápido. Ya está en el prototipo.</p>
            </div>
            <div className="le">
              <p>Observar cómo usan «Seleccionar todos» en una visita real.</p>
            </div>
            <div className="le">
              <p>Registrar qué obligación se incumple, para que las estadísticas sean más útiles.</p>
            </div>
          </div>
        </div>
        <div className="cr">
          <span>Producto desarrollado por</span>
          <span className="jl">
            <Image src="/images/rnt/julasoft.webp" alt="Julasoft" width={291} height={47} unoptimized />
          </span>
        </div>
      </div>
    </section>
  );
}
