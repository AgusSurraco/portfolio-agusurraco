import Image from "next/image";

export function RntProblem() {
  return (
    <section id="problema">
      <span className="gh" aria-hidden="true">02</span>
      <div className="w">
        <p className="lb">02 — Problema</p>
        <p className="lead">La única documentación que tuve fueron las planillas de cada rubro, con una premisa: digitalizar. Mostraban qué datos se pedían, pero no dónde se perdía el tiempo. Eso lo supe hablando con las inspectoras.</p>
        <div className="qr">
          <div className="qm" aria-hidden="true">
            <i />
            <i />
          </div>
          <p className="big">¿Cómo hacer que cada dato se cargue una sola vez, en el lugar, sin perder el respaldo legal del papel?</p>
        </div>
        <hr className="hr" />
        <ul className="k3">
          <li className="k">
            <i>01</i>
            <h3>Cargaban todo dos veces</h3>
            <p>Escribían la visita a mano y después volvían a la oficina a cargar los mismos datos.</p>
          </li>
          <li className="k">
            <i>02</i>
            <h3>Dependían de una impresora</h3>
            <p>Si no podían imprimir la planilla, cambiaban el día de la visita.</p>
          </li>
          <li className="k">
            <i>03</i>
            <h3>Cuidaban el reparto</h3>
            <p>Son dos, y ninguna quería hacer más inspecciones que la otra.</p>
          </li>
        </ul>
        <figure>
          <ul className="pan forms">
            <li>
              Alimentación
              <Image className="pp" src="/images/rnt/papel-1.webp" width={1000} height={1294} alt="Página del formulario de Alimentación" unoptimized />
            </li>
            <li>
              Alojamiento
              <Image className="pp" src="/images/rnt/papel-alojamiento.webp" width={1000} height={1294} alt="Página del formulario de Alojamiento" unoptimized />
            </li>
            <li>
              Información
              <Image className="pp" src="/images/rnt/papel-informacion.webp" width={1000} height={1294} alt="Página del formulario de Información" unoptimized />
            </li>
            <li>
              Recreación
              <Image className="pp" src="/images/rnt/papel-recreacion.webp" width={1000} height={1294} alt="Página del formulario de Recreación" unoptimized />
            </li>
            <li>
              Transporte
              <Image className="pp" src="/images/rnt/papel-transporte.webp" width={1000} height={1294} alt="Página del formulario de Transporte" unoptimized />
            </li>
          </ul>
          <figcaption>Las planillas originales del ministerio, una por rubro.</figcaption>
        </figure>
      </div>
    </section>
  );
}
