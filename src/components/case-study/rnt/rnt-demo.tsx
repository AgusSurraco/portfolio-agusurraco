export function RntDemo() {
  return (
    <div className="vd" id="demo">
      <div>
        <p className="lb">La app en funcionamiento</p>
        <h3>Una inspección completa, de la bandeja a la firma</h3>
        <p>Tocá un paso para verlo en el video, o Probar en vivo para navegarla vos. Los datos son de ejemplo.</p>
        <ol className="cap" id="cap">
          <li>
            <button type="button" data-t="0">Tomar la inspección</button>
          </li>
          <li>
            <button type="button" data-t="3.8">Programar la visita</button>
          </li>
          <li>
            <button type="button" data-t="7.6">Completar el formulario</button>
          </li>
          <li>
            <button type="button" data-t="19.2">Firmar en el lugar</button>
          </li>
          <li>
            <button type="button" data-t="31.2">Pasar a Dictamen</button>
          </li>
        </ol>
        <div className="go">
          <a className="bt f" href="#prototipo">Probar en vivo</a>
          <button className="bt" id="pp" type="button">Pausar</button>
        </div>
      </div>
      <div className="dev">
        <video id="vid" data-src="/videos/rnt/app-inspecciones.mp4" poster="/images/rnt/video-portada.webp" width={600} height={1300} muted loop playsInline preload="auto" aria-label="Demo de la app: tomar una inspección, programarla, completar el formulario, revisar el acta y firmar" />
      </div>
    </div>
  );
}
