import Image from "next/image";

export function RntHero() {
  return (
    <header className="hero" id="inicio">
      <div className="w top">
        <div>
          <div className="pil">
            <span className="tile" aria-hidden="true">RNT</span>
            <span className="pill">Caso de estudio · Turismo</span>
          </div>
          <h1>
            {"Inspecciones "}
            <span>sin papel.</span>
          </h1>
          <p className="sub">{"Una app para que las inspectoras de turismo de\u00a0El\u00a0Salvador carguen cada visita una sola vez, en el lugar."}</p>
          <a className="bt f ver" href="#demo">Ver la app</a>
        </div>
        <div className="pic">
          <Image className="pp" src="/images/rnt/papel-servicios.webp" width={1000} height={1294} alt="Planilla de inspección en papel" unoptimized priority />
          <Image className="ph" src="/images/rnt/servicios.webp" width={620} height={1306} alt="La misma sección en la app, con casillas para marcar servicios" unoptimized priority />
        </div>
      </div>
      <dl className="w meta">
        <div>
          <dt>Empresa</dt>
          <dd>
            <span className="jl">
              <Image src="/images/rnt/julasoft.webp" alt="Julasoft" width={291} height={47} unoptimized />
            </span>
          </dd>
        </div>
        <div>
          <dt>Rol</dt>
          <dd>Product Designer, a cargo del diseño</dd>
        </div>
        <div>
          <dt>Cliente</dt>
          <dd>{"Ministerio de\u00a0Turismo de\u00a0El\u00a0Salvador"}</dd>
        </div>
        <div>
          <dt>Período</dt>
          <dd>{"Octubre de 2025 a\u00a0junio de\u00a02026"}</dd>
        </div>
        <div>
          <dt>Equipo</dt>
          <dd>
            <a href="https://maruconte.com/" target="_blank" rel="noopener">Maria Eugenia Conte</a>
            {" (UX) y "}
            <a href="https://www.linkedin.com/in/valeria-soria-unlp/" target="_blank" rel="noopener">Valeria Soria</a>
            {" (analista)"}
          </dd>
        </div>
      </dl>
    </header>
  );
}
