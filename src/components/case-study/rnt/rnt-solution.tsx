import Image from "next/image";
import { RntDemo } from "./rnt-demo";
import { RntRoleInbox } from "./rnt-role-inbox";
import { RntVisit } from "./rnt-visit";

export function RntSolution() {
  return (
    <section id="solucion">
      <span className="gh" aria-hidden="true">04</span>
      <div className="w">
        <p className="lb">04 — Solución</p>
        <div className="two">
          <div className="tx">
            <h2>Toda la inspección, en una visita</h2>
            <p>La inspectora toma el trámite, acuerda la fecha, completa el formulario, suma fotos y cierra con las firmas. Todo en el teléfono.</p>
          </div>
          <nav className="li" aria-label="Decisiones de producto">
            <p>Seis decisiones de producto</p>
            <ol>
              <li>
                <a href="#decision-1">Que cada inspectora elija sus inspecciones</a>
              </li>
              <li>
                <a href="#decision-2">Una bandeja para todos, una app para la inspección</a>
              </li>
              <li>
                <a href="#decision-3">Marcar todo de un toque</a>
              </li>
              <li>
                <a href="#decision-4">Abrir solo la sección que hace falta</a>
              </li>
              <li>
                <a href="#decision-5">Corregir antes de firmar</a>
              </li>
              <li>
                <a href="#decision-6">Firmar en orden, en el lugar</a>
              </li>
            </ol>
          </nav>
        </div>
        <RntVisit />
        <RntDemo />
        <div className="dh" id="decisiones">
          <p className="lb">Decisiones de producto</p>
          <h2>Qué decidí, por qué y qué resigné</h2>
        </div>
        <div className="d an" id="decision-1">
          <div>
            <p className="nd">Decisión 1</p>
            <h3>Que cada inspectora elija sus inspecciones</h3>
            <dl className="dec">
              <div>
                <dt>Problema</dt>
                <dd>Primero propuse que el sistema las repartiera solo. Al hablarlo con ellas vi la falla: si una estaba de vacaciones, su inspección quedaba sin atender.</dd>
              </div>
              <div>
                <dt>Decidí</dt>
                <dd>Descarté mi idea. Las pendientes quedan a la vista de las dos y cada una toma las que va a hacer.</dd>
              </div>
              <div>
                <dt>Resigné</dt>
                <dd>Un reparto parejo garantizado por el sistema.</dd>
              </div>
            </dl>
          </div>
          <div className="pan">
            <div className="clip">
              <video data-src="/videos/rnt/anim-asignar.mp4" poster="/images/rnt/anim-asignar.webp" width={600} height={1300} muted loop playsInline preload="none" aria-label="La inspectora toma dos inspecciones de la bandeja y las ve en sus asignadas" />
              <button type="button" className="pz" aria-label="Pausar animación">
                <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5v14M15 5v14" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="d" id="decision-2">
          <div>
            <p className="nd">Decisión 2</p>
            <h3>Una bandeja para todos los roles, una app para la inspección</h3>
          </div>
          <dl className="dec">
            <div>
              <dt>Problema</dt>
              <dd>La web tenía que servir a todos los roles, y los datos propios de una inspección no entraban en una grilla común.</dd>
            </div>
            <div>
              <dt>Decidí</dt>
              <dd>Mantener las mismas columnas para todos y una sola bandeja de tareas para Usuario RNT e Inspector. Lo específico lo llevé a la app: contacto, ubicación, horario, formulario, fotos y firma.</dd>
            </div>
            <div>
              <dt>Resigné</dt>
              <dd>Ver el detalle de la inspección desde la grilla web.</dd>
            </div>
          </dl>
          <RntRoleInbox />
        </div>
        <div className="d" id="decision-3">
          <div>
            <p className="nd">Decisión 3</p>
            <h3>Marcar todo de un toque</h3>
          </div>
          <dl className="dec">
            <div>
              <dt>Problema</dt>
              <dd>En papel había que escribir sobre cada planilla, con listas largas de servicios y equipos.</dd>
            </div>
            <div>
              <dt>Decidí</dt>
              <dd>Sumar «Seleccionar todos» y dejar «Otros» para lo que la planilla no contempla.</dd>
            </div>
            <div>
              <dt>Resigné</dt>
              <dd>Algo de control: se puede dar por verificado algo que nadie miró. Es lo primero que observaría en el uso real.</dd>
            </div>
          </dl>
          <figure>
            <div className="pan vs">
              <div>
                <h4>Antes</h4>
                <Image className="pp" src="/images/rnt/papel-servicios.webp" width={1000} height={1294} alt="Tabla de servicios de un restaurante en la planilla de papel" unoptimized />
              </div>
              <div>
                <h4>Después</h4>
                <div className="clip">
                  <video data-src="/videos/rnt/anim-seleccionar.mp4" poster="/images/rnt/anim-seleccionar.webp" width={600} height={1300} muted loop playsInline preload="none" aria-label="La inspectora marca todos los servicios de un toque, desmarca dos y describe otro servicio" />
                  <button type="button" className="pz" aria-label="Pausar animación">
                    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9 5v14M15 5v14" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <figcaption>Los servicios de un restaurante, en la planilla y en la app.</figcaption>
          </figure>
        </div>
        <div className="d an" id="decision-4">
          <div>
            <p className="nd">Decisión 4</p>
            <h3>Abrir solo la sección que hace falta</h3>
            <dl className="dec">
              <div>
                <dt>Problema</dt>
                <dd>El formulario es largo y creció: el ministerio sumó higiene, medio ambiente y redes sociales.</dd>
              </div>
              <div>
                <dt>Decidí</dt>
                <dd>Mantener las secciones que ya conocían y hacerlas colapsables, para completar o modificar en cualquier orden, sin campos obligatorios.</dd>
              </div>
              <div>
                <dt>Resigné</dt>
                <dd>La garantía de que cada formulario llegue completo. Por eso se puede revisar antes de firmar.</dd>
              </div>
            </dl>
          </div>
          <div className="pan">
            <div className="clip">
              <video data-src="/videos/rnt/anim-colapsables.mp4" poster="/images/rnt/anim-colapsables.webp" width={600} height={1300} muted loop playsInline preload="none" aria-label="La inspectora abre y cierra secciones del formulario en cualquier orden" />
              <button type="button" className="pz" aria-label="Pausar animación">
                <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5v14M15 5v14" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="d an" id="decision-5">
          <div>
            <p className="nd">Decisión 5</p>
            <h3>Corregir antes de firmar</h3>
            <dl className="dec">
              <div>
                <dt>Problema</dt>
                <dd>Durante la visita se puede escapar un dato o cargar uno mal.</dd>
              </div>
              <div>
                <dt>Decidí</dt>
                <dd>Dar dos oportunidades para corregir: editar cualquier sección del formulario, o revisar y editar cada documento en el momento de firmar.</dd>
              </div>
              <div>
                <dt>Resigné</dt>
                <dd>Poder editar siempre: al confirmar, los documentos quedan cerrados y recién ahí se firman.</dd>
              </div>
            </dl>
          </div>
          <div className="pan">
            <div className="clip">
              <video data-src="/videos/rnt/anim-corregir.mp4" poster="/images/rnt/anim-corregir.webp" width={600} height={1300} muted loop playsInline preload="none" aria-label="Al revisar el documento, la inspectora ve 600 sillas, edita el dato a 48 y vuelve a la firma" />
              <button type="button" className="pz" aria-label="Pausar animación">
                <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5v14M15 5v14" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="d" id="decision-6">
          <div>
            <p className="nd">Decisión 6</p>
            <h3>Firmar en orden, en el lugar</h3>
          </div>
          <dl className="dec">
            <div>
              <dt>Problema</dt>
              <dd>El cierre necesita el mismo respaldo que el papel: planillas, acta y firmas de las dos partes.</dd>
            </div>
            <div>
              <dt>Decidí</dt>
              <dd>Que cada paso habilite el siguiente. El acta se arma con los datos ya cargados, y solo se escriben las observaciones.</dd>
            </div>
            <div>
              <dt>Resigné</dt>
              <dd>Un cierre más rápido: nadie firma hasta que el paso anterior está listo.</dd>
            </div>
          </dl>
          <figure className="fx">
            <ol className="fp">
              <li>
                <button type="button" data-t="0">
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <path className="lo" d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3" />
                    <path className="ck" d="M5 13l5 5L20 7" />
                  </svg>
                  <span>
                    <b>El acta se completa sola</b>
                    Fecha, empresa y encargado ya estaban cargados.
                  </span>
                </button>
              </li>
              <li>
                <button type="button" data-t="6.27">
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <path className="lo" d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3" />
                    <path className="ck" d="M5 13l5 5L20 7" />
                  </svg>
                  <span>
                    <b>La inspectora confirma</b>
                    Se cierran los documentos y se habilita la primera firma.
                  </span>
                </button>
              </li>
              <li>
                <button type="button" data-t="9.35">
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <path className="lo" d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3" />
                    <path className="ck" d="M5 13l5 5L20 7" />
                  </svg>
                  <span>
                    <b>Firma el encargado</b>
                    Se habilita la firma de la inspectora.
                  </span>
                </button>
              </li>
              <li>
                <button type="button" data-t="13.57">
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <path className="lo" d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3" />
                    <path className="ck" d="M5 13l5 5L20 7" />
                  </svg>
                  <span>
                    <b>Firma la inspectora</b>
                    El trámite pasa a la etapa Dictamen.
                  </span>
                </button>
              </li>
            </ol>
            <div className="clip">
              <video data-src="/videos/rnt/anim-firmar.mp4" poster="/images/rnt/anim-firmar.webp" width={600} height={1300} muted loop playsInline preload="none" aria-label="El acta aparece con los datos ya cargados, la inspectora confirma los documentos, firma el encargado y después firma la inspectora" />
              <button type="button" className="pz" aria-label="Pausar animación">
                <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5v14M15 5v14" />
                </svg>
              </button>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
