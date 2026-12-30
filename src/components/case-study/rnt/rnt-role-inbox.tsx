import Image from "next/image";

export function RntRoleInbox() {
  return (
    <figure className="rol" id="rol" data-r="0">
      <div className="rt" role="group" aria-label="Elegir rol">
        <button type="button" aria-pressed="true">Empresario</button>
        <button type="button" aria-pressed="false">Usuario RNT</button>
        <button type="button" aria-pressed="false">Inspector</button>
      </div>
      <div className="pan lap">
        <div className="lid">
          <div className="nb" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>Registro nacional de turismo</span>
          </div>
          <div className="sc" tabIndex={0} role="group" aria-label="Bandeja web según el rol">
            <div className="sz">
              <div className="w9" aria-hidden="true">
                <div className="hd">
                  <Image src="/images/rnt/logo-sv.webp" alt="" width={176} height={26} unoptimized />
                  <span className="s">
                    Buscar
                    <i>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="11" cy="11" r="6" />
                        <path d="M16 16l4 4" />
                      </svg>
                    </i>
                  </span>
                  <b>ES</b>
                  <span className="us">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21c0-5 4-7 8-7s8 2 8 7" />
                    </svg>
                    Usuario
                  </span>
                </div>
                <div className="bd">
                  <h4>Bienvenido Juan Matias</h4>
                  <div className="t">
                    <span className="g">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M4 9l5 2 1 4 3 1v4M13 3l-1 4 3 2 5-1M15 13h5" />
                      </svg>
                    </span>
                    <h5>Trámites en proceso</h5>
                  </div>
                  <p className="u">Registro nacional de turismo</p>
                  <div className="ac">
                    <div>
                      <div className="tl">
                        <span className="s">
                          Buscar
                          <i>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <circle cx="11" cy="11" r="6" />
                              <path d="M16 16l4 4" />
                            </svg>
                          </i>
                        </span>
                        <span className="f">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M4 5h16l-6 7v7l-4-2v-5z" />
                          </svg>
                          Filtros
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="co">
                    <div className="tb">
                      <div className="r h c6">
                        <span>Empresa</span>
                        <span>Rubro</span>
                        <span>Tipo de trámite</span>
                        <span>Última modificación</span>
                        <span>Etapa</span>
                        <span>Estado</span>
                      </div>
                      <div className="rs">
                        <p className="no">No tiene trámites en proceso</p>
                        <div className="r c6">
                          <span>Nombre de la empresa</span>
                          <span>Alimentación</span>
                          <span>Inscripción en RNT</span>
                          <span>dd/mm/aaaa</span>
                          <span>Inspección</span>
                          <span>
                            <em>Pendiente</em>
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="et">Misma grilla para todos</span>
                  </div>
                  <div className="vs3">
                    <div>
                      <div className="t">
                        <span className="g">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M4 9l5 2 1 4 3 1v4M13 3l-1 4 3 2 5-1M15 13h5" />
                          </svg>
                        </span>
                        <h5>Empresas asociadas</h5>
                        <span className="bs">
                          <b>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z" />
                              <circle cx="12" cy="12" r="3" />
                            </svg>
                            Ver mis ofertas
                          </b>
                          <b>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                            Registrar oferta
                          </b>
                          <b>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                            Registrar empresa
                          </b>
                        </span>
                      </div>
                      <div className="tb">
                        <div className="r h c6b">
                          <span>Empresa / Atractivo turístico</span>
                          <span>Sucursal</span>
                          <span>Rubro</span>
                          <span>RNT</span>
                          <span>Estado</span>
                          <span />
                        </div>
                        <div className="r c6b">
                          <span>Nombre de la empresa o atractivo turístico</span>
                          <span>Nro - Nombre</span>
                          <span>Alimentación</span>
                          <span>No</span>
                          <span>
                            <em className="v">Aprobado</em>
                          </span>
                          <span>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z" />
                              <circle cx="12" cy="12" r="3" />
                            </svg>
                          </span>
                        </div>
                        <div className="r c6b">
                          <span>Nombre de la empresa o atractivo turístico</span>
                          <span>Nro - Nombre</span>
                          <span>Alimentación</span>
                          <span>Sí</span>
                          <span>
                            <em className="v">Aprobado</em>
                          </span>
                          <span>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z" />
                              <circle cx="12" cy="12" r="3" />
                            </svg>
                          </span>
                        </div>
                      </div>
                      <div className="t">
                        <span className="g">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M4 9l5 2 1 4 3 1v4M13 3l-1 4 3 2 5-1M15 13h5" />
                          </svg>
                        </span>
                        <h5>Personas jurídicas</h5>
                        <span className="bs">
                          <b>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                            Registrar persona
                          </b>
                        </span>
                      </div>
                      <div className="tb">
                        <div className="r h c4">
                          <span>Razón social</span>
                          <span>NIT</span>
                          <span>Estado</span>
                          <span />
                        </div>
                        <div className="r c4">
                          <span>RS1</span>
                          <span>Nro - Nombre</span>
                          <span>
                            <em className="v">Aprobado</em>
                          </span>
                          <span>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M4 20l1-5L16 4l4 4L9 19z" />
                            </svg>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M5 7h14M10 3h4M7 7v13h10V7M10 11v5M14 11v5" />
                            </svg>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z" />
                              <circle cx="12" cy="12" r="3" />
                            </svg>
                          </span>
                        </div>
                        <div className="r c4">
                          <span>RS2</span>
                          <span>Nro - Nombre</span>
                          <span>
                            <em className="v">Aprobado</em>
                          </span>
                          <span>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M4 20l1-5L16 4l4 4L9 19z" />
                            </svg>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M5 7h14M10 3h4M7 7v13h10V7M10 11v5M14 11v5" />
                            </svg>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z" />
                              <circle cx="12" cy="12" r="3" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="t">
                        <span className="g">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M4 9l5 2 1 4 3 1v4M13 3l-1 4 3 2 5-1M15 13h5" />
                          </svg>
                        </span>
                        <h5>Bandeja de entrada de tareas</h5>
                        <span className="et2">La misma para Usuario RNT e Inspector</span>
                      </div>
                      <p className="u">Registro nacional de turismo</p>
                      <div className="tl">
                        <span className="s">
                          Buscar
                          <i>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <circle cx="11" cy="11" r="6" />
                              <path d="M16 16l4 4" />
                            </svg>
                          </i>
                        </span>
                        <span className="f">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M4 5h16l-6 7v7l-4-2v-5z" />
                          </svg>
                          Filtros
                        </span>
                      </div>
                      <div className="tb">
                        <div className="r h c7">
                          <span>Empresa</span>
                          <span>Rubro</span>
                          <span>Tipo de trámite</span>
                          <span>Última modificación</span>
                          <span>Etapa</span>
                          <span>Estado</span>
                          <span />
                        </div>
                        <div className="r c7">
                          <span>Nombre de la empresa</span>
                          <span>Alimentación</span>
                          <span>Inscripción en RNT</span>
                          <span>dd/mm/aaaa</span>
                          <span>Inicial</span>
                          <span>
                            <em>Pendiente</em>
                          </span>
                          <span>
                            <b className="as">
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M4 13l5 5L20 6" />
                              </svg>
                              Asignar
                            </b>
                          </span>
                        </div>
                        <div className="r c7">
                          <span>Nombre de la empresa</span>
                          <span>Alimentación</span>
                          <span>Cancelación</span>
                          <span>dd/mm/aaaa</span>
                          <span>Inicial</span>
                          <span>
                            <em>Pendiente</em>
                          </span>
                          <span>
                            <b className="as">
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M4 13l5 5L20 6" />
                              </svg>
                              Asignar
                            </b>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="base" aria-hidden="true" />
        <button type="button" className="pz" aria-label="Pausar animación">
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5v14M15 5v14" />
          </svg>
        </button>
      </div>
      <figcaption id="rolt">Empresario: sigue sus trámites y administra sus empresas y personas jurídicas.</figcaption>
    </figure>
  );
}
