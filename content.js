/* ============================================================
   3 EJES DEL SUEÑO CAPITULAR · AUDACIA TRANSFORMADORA
   «Convocados por la Misión» · Provincia San José del Sur · CMF
   Colegio Corazón de María · Antofagasta
   ============================================================ */

const E = (n, style = '', cls = '') =>
  `<img class="e3d ${cls}" src="img/${n}.png" alt="" style="${style}">`;

const hot = (x, y, key, label, color = '') =>
  `<button class="hot ${color} ${x > 62 ? 'rev' : ''}" style="left:${x}%;top:${y}%" data-pop="${key}" aria-label="${label || 'Más información'}"><span class="hot-dot">+</span>${label ? `<span class="hot-label">${label}</span>` : ''}</button>`;

const term = (key, text) => `<span role="button" tabindex="0" class="term" data-pop="${key}">${text}</span>`;

const P = (s) => `<p>${s}</p>`;

/* Síntesis transversal breve de los 3 sueños y 3 ejes para cada capítulo */
function ejeRibbon(active = 0) {
  const items = [
    { n: 1, c: '#2563EB', t: '1 · Trascendencia', s: 'Sueño de arraigo en Cristo; nos impulsa al encuentro y sentido.' },
    { n: 2, c: '#D97706', t: '2 · Fraternidad', s: 'Sueño de comunión diversa; nos impulsa a cuidar vínculos.' },
    { n: 3, c: '#E11D48', t: '3 · Audacia (Anuncio)', s: 'Sueño en salida a periferias; nos impulsa a transformar.' }
  ];
  return `<div class="eje-ribbon">${items.map(x => `<div class="eje-pill ${active === x.n ? 'is-now' : ''}" style="--ec:${x.c}"><b>${x.t}</b><span>${x.s}</span></div>`).join('')}</div>`;
}

/* ---------- Page templates ---------- */
function cover(b) {
  return {
    kind: 'cover',
    html: `<div class="pg-cover" style="background-image:url(img/${b.img})">
      <div class="cover-label" style="--c:${b.color}">
        <span class="cover-badge">${b.badge || `Capítulo ${b.n}`}</span>
        <h1>${b.title}</h1>
        <p>${b.sub}</p>
      </div>
      <div class="cover-brand">Sueño Capitular · Convocados por la Misión · CODEMA</div>
    </div>`
  };
}

function back(b) {
  return {
    kind: 'back',
    html: `<div class="pg-back" style="--c:${b.color}">
      <div class="back-casa"><b class="c">2</b><b class="a2">0</b><b class="a1">2</b><b class="s">7</b></div>
      <p class="back-verbs">Trascendencia · Fraternidad · Audacia Transformadora</p>
      <p class="back-note">${b.backNote || '«Educar con Audacia, para Arraigar en Cristo»'}</p>
      ${E('sparkles', 'width:50px;margin-top:14px', 'bob')}
      <p class="back-foot">Provincia San José del Sur · Misioneros Claretianos<br>Colegio Corazón de María · Antofagasta · Fundación Padre Mariano Avellana</p>
    </div>`
  };
}

function text(o) {
  return {
    kind: 'text',
    html: `<div class="pg-text ${o.cols === 1 ? 'one' : ''}" style="--c:${o.color || '#7C3AED'}">
      <header class="pt-head">
        ${o.icon ? E(o.icon, '', 'pt-icon bob') : ''}
        <span class="kicker">${o.kicker || ''}</span>
        <h2>${o.title}</h2>
        ${o.lead ? `<p class="lead">${o.lead}</p>` : ''}
      </header>
      <div class="pt-body">${o.body}</div>
    </div>`
  };
}

function splash(o) {
  return {
    kind: 'splash',
    html: `<div class="pg-splash" style="background:${o.bg}">
      ${o.deco || ''}
      <div class="sp-title ${o.titlePos || ''}">
        ${o.kicker ? `<span class="kicker light">${o.kicker}</span>` : ''}
        <h2>${o.title}</h2>
        ${o.sub ? `<p>${o.sub}</p>` : ''}
      </div>
      ${o.inner || ''}
      ${(o.hots || []).join('')}
      ${o.hint === false ? '' : '<div class="tap-hint">Toca lo que tiene <b>+</b> para profundizar</div>'}
    </div>`
  };
}

function charPage(o) {
  return {
    kind: 'splash',
    html: `<div class="pg-char" style="background:${o.bg}">
      <div class="sp-title">
        ${o.kicker ? `<span class="kicker light">${o.kicker}</span>` : ''}
        <h2>${o.title}</h2>
        ${o.sub ? `<p>${o.sub}</p>` : ''}
      </div>
      <div class="char-stage">
        <div class="char-halo"></div>
        ${o.video ? `
          <div class="char-video-box" id="codiVideoStage">
            <canvas id="codiCanvas" width="360" height="465" style="display:none"></canvas>
            <img class="cv-fallback" src="img/${o.img}" alt="${o.title}">
          </div>` : `<img class="char-img" src="img/${o.img}" alt="${o.title}">`}
        ${(o.hots || []).join('')}
      </div>
      <div class="char-cap">
        <b>${o.capTitle}</b>
        <small>${o.capSub}</small>
        ${o.cta ? `<button class="codi-cta" type="button" data-codi-jump>🐾 ¡Ver saltar y voltear a Codili!</button>` : ''}
      </div>
      ${o.hint === false ? '' : '<div class="tap-hint">Toca lo que tiene <b>+</b> para descubrir más</div>'}
    </div>`
  };
}

const COL = { c: '#2563EB', a1: '#E11D48', s: '#059669', a2: '#D97706', p: '#7C3AED', t: '#0EA5E9' };

/* ============================================================
   POPOVERS INTERACTIVOS
   ============================================================ */
const POPS = {
  /* --- Hero Tiles --- */
  'h-eje1': { img: 'open_book', color: COL.c, t: '2 · Eje 1: Apertura a la Trascendencia', h: '<p><b>Sueño 1:</b> <em>«Soñamos una comunidad provincial arraigada en Jesucristo y su Buena Noticia que, al estilo de Claret, se enciende en la pasión por la vida plena de la humanidad y de la Casa Común.»</em></p><p><b>Qué se entiende:</b> Provocar en la misión un encuentro vivo con Jesucristo y el Reino. Es la raíz basal e irrenunciable.</p><p><b>A qué impulsa:</b> A cultivar oración, discernimiento sinodal y sentido evangélico en todo apostolado.</p>' },
  'h-eje2': { img: 'heart_hands', color: COL.a2, t: '0 · Eje 2: Cuidado de la Fraternidad', h: '<p><b>Sueño 2:</b> <em>«Soñamos comunidades que cuidan y cultivan la fraternidad en diálogo intercultural e intergeneracional, valorando la riqueza de la diversidad.»</em></p><p><b>Qué se entiende:</b> Vivir la profecía de la comunión con gestos concretos de confianza, acompañamiento y cuidado de los vínculos.</p><p><b>A qué impulsa:</b> A sanar heridas, prevenir abusos, practicar la cordialidad y acoger sin exclusión.</p>' },
  'h-eje3': { img: 'fire', color: COL.a1, t: '2 · ¡Anuncio! Eje 3: Audacia Transformadora', h: '<p><b>Sueño 3:</b> <em>«Soñamos una acción misionera encarnada, que se conmueve ante la realidad, y se compromete audazmente con las periferias, para la transformación del mundo según el designio de Dios.»</em></p><p><b>Qué se entiende:</b> Conversión pastoral capaz de producir cambios significativos.</p><p><b>A qué impulsa:</b> A salir del anquilosamiento y abrirnos a la creatividad del Espíritu.</p>' },
  'h-sueno': { img: 'compass', color: COL.s, t: '7 · Misión · Convocados por la Misión', h: '<p>Los <b>3 ejes transversales</b> interactúan y fraguan el Sueño Provincial de los Misioneros Claretianos (Provincia San José del Sur).</p><p>En el <b>Colegio Corazón de María</b> encarnan nuestro lema PEI: <em>«Educar con Audacia, para Arraigar en Cristo»</em>.</p>' },

  /* --- Libro 1: Sueño Capitular --- */
  'm-disc': { img: 'dove', color: COL.p, t: 'Discernimiento Sinodal (Ap 2,7)', h: '<p><em>«El discernimiento eclesial no es una técnica organizativa, sino una práctica espiritual que hay que vivir en la fe.»</em> (Por una Iglesia sinodal, 82).</p><p>Nos invita a escuchar en conciencia qué dice hoy el Espíritu a nuestra comunidad escolar y pastoral.</p>' },
  'm-casa': { img: 'folded_hands', color: COL.a2, t: 'Oración Apostólica (CASA) × 3 Ejes', h: '<p>La plegaria de San Antonio María Claret (Autobiografía, 233) abraza los tres ejes:</p><ul><li><b>Conocer y Alabar</b> → Apertura a la Trascendencia</li><li><b>Amar</b> → Cuidado de la Fraternidad</li><li><b>Servir</b> → Audacia Transformadora</li></ul>' },
  'm-pobres': { img: 'handshake', color: COL.s, t: 'Los pobres y su justicia', h: '<p><em>Convocados por la misión, 34:</em> Priorizar a quienes sufren exclusión, pobreza o vulnerabilidad, pasando de la asistencia puntual a la transformación social con justicia.</p>' },
  'm-jovenes': { img: 'rocket', color: COL.c, t: 'Los jóvenes y sus proyectos de vida', h: '<p>Acompañar a niños, niñas y jóvenes para que descubran su vocación, desplieguen su liderazgo y sean protagonistas del anuncio del Evangelio.</p>' },
  'm-familias': { img: 'heart_hands', color: COL.a1, t: 'Las familias y sus nuevas configuraciones', h: '<p>Comunidad que acoge sin juicios, escucha con ternura y acompaña la diversidad real de los hogares del colegio.</p>' },
  'm-comun': { img: 'globe_showing_americas', color: COL.t, t: 'Un Pueblo habitando una Casa Común', h: '<p>Todo ser humano y la creación entera claman gestos proféticos de esperanza y ecología integral desde el desierto costero de Antofagasta.</p>' },
  'ma-corazon': { img: 'red_heart', color: COL.a1, t: 'Corazón de María · Creatividad y Ternura', h: '<p><em>«Acércanos siempre a María, Madre y Maestra de los discípulos de la Palabra, para que, como Ella, seamos creativos en la cercanía, la compasión y la ternura que transforman el mundo.»</em> (Cordiales desde su Corazón).</p>' },
  'ma-espada': { img: 'sparkles', color: COL.p, t: 'Fortaleza ante el dolor', h: '<p>El corazón traspasado recuerda que la maternidad de María no huye de las heridas del pueblo: acompaña, sana vínculos (Eje 2) y sostiene la esperanza en medio de la cruz.</p>' },
  'ma-rosas': { img: 'dove', color: COL.s, t: 'Alianza con esta tierra', h: '<p>Como canta <em>María de la Esperanza</em>: ella abrió su corazón en América Latina y camina con los pueblos para reconciliar y sanar heridas.</p>' },

  /* --- Libro 2: Eje 1 Trascendencia --- */
  't-palabra': { img: 'open_book', color: COL.c, t: '1 · Encuentro con la Palabra', h: '<p>Provocar en la escuela y pastoral un encuentro personal y comunitario con Jesucristo vivo y su Buena Noticia, más allá de ritos rutinarios.</p>' },
  't-oracion': { img: 'candle', color: COL.a2, t: '2 · Interioridad y Silencio', h: '<p>Espacios cotidianos de oración matutina, Lectio y Oratorios donde estudiantes y educadores cultiven la libertad interior y la escucha del Espíritu.</p>' },
  't-liturgia': { img: 'musical_notes', color: COL.p, t: '3 · Celebrar con Sentido', h: '<p>Comprender los signos de la fe y celebrar la Pascua y fiestas claretianas con participación libre, artística y profunda.</p>' },
  't-vocacion': { img: 'compass', color: COL.s, t: '4 · Sentido y Proyecto de Vida', h: '<p>Ayudar a cada joven a preguntarse para quién soy y descubrir que la fe en Cristo enciende la pasión por la vida plena.</p>' },
  'cl-lampara': { img: 'fire', color: COL.a1, t: 'Lámpara que enciende a otros', h: '<p>Claret escribía que un misionero arde en la caridad de Dios: la Apertura a la Trascendencia (Eje 1) es el fuego interior que vuelve creíble toda Audacia (Eje 3).</p>' },
  'cl-medios': { img: 'mobile_phone', color: COL.c, t: '«Por todos los medios posibles»', h: '<p>La intimidad con la Palabra impulsó a Claret a innovar con libros, hojas volantes, misiones populares y hoy cultura digital.</p>' },
  'cl-conocer': { img: 'light_bulb', color: COL.a2, t: '«Que te conozca y te haga conocer»', h: '<p>Su Oración Apostólica une contemplación y misión: nadie guarda el encuentro con Cristo solo para sí.</p>' },

  /* --- Libro 3: Eje 2 Fraternidad --- */
  'f-cordial': { img: 'smiling_face_with_hearts', color: COL.a1, t: 'Cordialidad Misionera (Pablo Largo, CMF)', h: '<p><em>«La cordialidad se refiere a la relación afectuosa con las personas con quienes nos comunicamos. Un misionero no puede ser una persona sin entrañas, sin corazón, embutida en una coraza de seca indiferencia.»</em></p>' },
  'f-tes': { img: 'books', color: COL.p, t: 'Clave Bíblica · 1 Tes. 5, 15-22', h: '<p><em>«Esfuércense por hacer siempre el bien entre ustedes y con todo el mundo. Estén siempre alegres. Oren sin cesar... No extingan la acción del Espíritu; examínenlo todo y quédense con lo bueno. Cuídense del mal en todas sus formas.»</em></p>' },
  'f-inter': { img: 'rainbow', color: COL.t, t: 'Diálogo Intercultural', h: '<p>Reconocer la riqueza de pueblos originarios, estudiantes migrantes y culturas del Norte Grande como don para la comunidad educativa.</p>' },
  'f-gener': { img: 'busts_in_silhouette', color: COL.s, t: 'Diálogo Intergeneracional', h: '<p>Tejer puentes entre niños, jóvenes, educadores, familias y adultos mayores para transmitir memoria y renovar esperanza.</p>' },
  'f-buentrato': { img: 'check_mark_button', color: COL.a2, t: 'Prevención y Buen Trato', h: '<p>El Eje 2 exige protocolos claros, ambientes seguros y gestos concretos para sanar heridas del pasado y prevenir toda forma de abuso.</p>' },
  'f-familias': { img: 'heart_hands', color: COL.a1, t: 'Acogida a Toda Familia', h: '<p>Acompañar con respeto y escucha empática a todas las configuraciones familiares que confían la educación de sus hijos al CODEMA.</p>' },
  'mr-norte': { img: 'mountain', color: COL.a2, t: 'Apóstol del Norte de Chile', h: '<p>El P. Mariano Avellana predicó cerca de 400 misiones en el norte minero desde 1873, llevando cercanía a enfermos, presos y trabajadores.</p>' },
  'mr-dulzura': { img: 'smiling_face_with_hearts', color: COL.a1, t: 'Fortaleza, dulzura y compasión', h: '<p>Su vida enseña cómo cuidar los vínculos: firmeza profética unida a un corazón cercano que nunca humilla ni abandona.</p>' },
  'mr-fund': { img: 'school', color: COL.s, t: 'Fundación Padre Mariano Avellana', h: '<p>Sostenedora del Colegio Corazón de María de Antofagasta: educar en el desierto es custodiar la fraternidad y la esperanza.</p>' },

  /* --- Libro 4: Eje 3 Audacia Transformadora --- */
  'au-rupt1': { img: 'fire', color: COL.a1, t: 'De la rutina → Creatividad del Espíritu', h: '<p>Romper la inercia del «siempre se ha hecho así» para escuchar lo nuevo que Dios suscita en nuestras aulas y equipos pastorales.</p>' },
  'au-rupt2': { img: 'rocket', color: COL.c, t: 'De puertas adentro → Salida a periferias', h: '<p>Mover el centro de gravedad de la comodidad hacia las fronteras sociales, juveniles, digitales y ecológicas de Antofagasta.</p>' },
  'au-rupt3': { img: 'compass', color: COL.p, t: 'Del miedo al cambio → Conversión pastoral', h: '<p>No basta maquillar actividades: la audacia transformadora revisa criterios, tiempos y estilos para producir cambios significativos.</p>' },
  'au-rupt4': { img: 'seedling', color: COL.s, t: 'De gestos aislados → Transformación real', h: '<p>Integrar el Sello Cordimariano de Transformación Social con aprendizaje-servicio, justicia y cuidado de la Casa Común.</p>' },
  'cl4-fuego': { img: 'fire', color: COL.a1, t: 'El Espíritu enciende la Audacia', h: '<p>Claret sostiene la llama con la paloma: la audacia claretiana no es voluntarismo humano, sino docilidad valiente al Espíritu Santo.</p>' },
  'cl4-salida': { img: 'globe_showing_americas', color: COL.c, t: 'Misionero sin fronteras', h: '<p>De tejedor en Sallent a apóstol itinerante y arzobispo defensor de pobres y esclavos en Cuba: Claret renovó estilos cuando la misión lo exigió.</p>' },
  'cd-joven': { img: 'rocket', color: COL.c, t: 'Juventud Audaz y Protagonista', h: '<p>Codili representa la energía de nuestros estudiantes: jóvenes que no se quedan mirando desde la grada, sino que transforman su colegio y ciudad.</p>' },
  'cd-aps': { img: 'handshake', color: COL.s, t: 'Aprendizaje-Servicio y Solidaridad', h: '<p>Conectar lo que aprendemos en clases con necesidades reales de hogares, adultos mayores y barrios cercanos.</p>' },
  'cd-casa': { img: 'seedling', color: COL.a2, t: 'Guardianes de la Casa Común', h: '<p>Desde el desierto y el mar de Antofagasta, asumir conciencia ecológica frente al extractivismo y el cuidado de la vida.</p>' },
  'cd-ciber': { img: 'mobile_phone', color: COL.a1, t: 'Cibermisioneros Creativos', h: '<p>Habitar las redes con verdad, belleza y esperanza, anunciando el Evangelio en el lenguaje de hoy.</p>' },

  /* --- Libro 5: Definiciones --- */
  'df-urgente': { img: 'bell', color: COL.a2, t: 'En lo urgente · con atención', h: '<p><em>«En Claret, la urgencia fue sinónimo de disponibilidad y apertura. La atención, por su parte, el medio para centrar la mirada y percibir las llamadas de Dios en la vida del mundo.»</em></p>' },
  'df-oportuno': { img: 'compass', color: COL.c, t: 'En lo oportuno · con discernimiento', h: '<p><em>«Claret forjó su misión en gestos oportunos según las necesidades de su gente y de su tiempo. Gracias al discernimiento, siempre centrado en la Palabra, expandió su mirada y procuró la felicidad de los demás.»</em></p>' },
  'df-eficaz': { img: 'sparkles', color: COL.a1, t: 'En lo eficaz · con creatividad', h: '<p><em>«Para Claret, la eficacia del amor a Dios y al prójimo, vividos como un único amor, fue una fuerza capaz de transformarlo todo. Por ello, se sirvió de su creatividad para dar respuestas acordes a ese amor y así provocar encuentros de Vida.»</em></p>' },

  /* --- Libro 6: Guías y Oración --- */
  'g-claret': { img: 'char-claret-1', rawImg: 'img/char-claret-1.png', color: COL.c, t: 'San Antonio María Claret', h: '<p>Nos enseña la <b>Apertura a la Trascendencia</b> (fuego de la Palabra) y la <b>Audacia Transformadora</b> («por todos los medios posibles»).</p>' },
  'g-maria': { img: 'char-maria', rawImg: 'img/char-maria.png', color: COL.a1, t: 'Corazón de María · Madre y Maestra', h: '<p>Custodia nuestro colegio y nos forma en cercanía, compasión y ternura creativa para transformar el mundo.</p>' },
  'g-mariano': { img: 'char-mariano', rawImg: 'img/char-mariano.png', color: COL.a2, t: 'Ven. P. Mariano Avellana, CMF', h: '<p>Apóstol del Norte de Chile y patrono de nuestra Fundación: modelo de <b>Cuidado de la Fraternidad</b> con fortaleza y dulzura.</p>' },
  'g-codi': { img: 'char-codi-1', rawImg: 'img/char-codi-1.png', color: COL.t, t: 'Codili el Puma · Mascota CODEMA', h: '<p>Con el Corazón de María en su pecho, Codili anima a toda la comunidad a dar el salto de la <b>Audacia Transformadora</b> con alegría y garra misionera.</p>' },
  'or-eje1': { img: 'open_book', color: COL.c, t: 'Arraigados en el Evangelio (Eje 1)', h: '<p>La oración pide el don de la escucha atenta para arraigarnos en la alegría del Evangelio con pasión por la vida plena.</p>' },
  'or-eje2': { img: 'heart_hands', color: COL.a2, t: 'Cuidado Mutuo y Diversidad (Eje 2)', h: '<p>Pedimos crecer en el cuidado mutuo para cultivar una fraternidad que acoge la riqueza de la diversidad.</p>' },
  'or-eje3': { img: 'fire', color: COL.a1, t: 'Acción Creativa que Transforma (Eje 3)', h: '<p>Pedimos que el Espíritu mueva el corazón para discernir una acción misionera encarnada en los signos de los tiempos.</p>' },
  'or-maria': { img: 'red_heart', color: COL.p, t: 'Como María, Madre y Maestra', h: '<p>Ella inspira nuestra cercanía, compasión y ternura para transformar el mundo según el Corazón de Dios.</p>' }
};

/* ============================================================
   6 CAPÍTULOS (Cada uno con síntesis de los 3 sueños/ejes + profundidad)
   ============================================================ */
const BOOKS = [];

/* ---------------- CAPÍTULO 1: EL SUEÑO CAPITULAR ---------------- */
{
  const b = {
    id: 'sueno', n: 1, img: 'cover-1-sueno.svg', color: COL.p,
    badge: 'Capítulo 1 · Marco Capitular',
    title: 'El Sueño Capitular',
    sub: 'Convocados por la Misión · Los 3 sueños y sus 3 ejes transversales',
    backNote: 'Tres ejes dinámicos que fraguan el Sueño Provincial en cada comunidad'
  };
  b.pages = [
    cover(b),
    text({
      kicker: 'III Capítulo Provincial · Provincia San José del Sur', title: 'Un tiempo de discernimiento', icon: 'dove', color: COL.p,
      lead: 'Desde «Convocados por la Misión», la Provincia distingue tres ejes transversales que interactúan y fraguan el sueño común.',
      body:
        ejeRibbon(0) +
        `<div class="quote-box" style="--c:${COL.p}">«El discernimiento eclesial no es una técnica organizativa, sino una práctica espiritual que hay que vivir en la fe. Requiere libertad interior, humildad, oración, confianza mutua, apertura a la novedad y abandono a la voluntad de Dios... para buscar juntos reconocer “lo que el Espíritu dice a las Iglesias” (Ap 2,7).»<cite>Por una Iglesia sinodal: comunión, participación y misión, 82</cite></div>` +
        P(`Los <b>ejes transversales para la evangelización</b> se entienden como dinamizadores que orientan los planes pastorales de cada comunidad, colegio o equipo pastoral, preparando el camino hacia el anuncio central de hoy: el tercer eje, la ${term('h-eje3', 'Audacia Transformadora')}.`)
    }),
    text({
      kicker: 'Los 3 Sueños y los 3 Ejes', title: '¿Qué soñamos y a qué nos impulsa?', icon: 'compass', color: COL.c,
      body:
        `<ul class="cards4">
          <li style="--c:${COL.c}"><b>1 · Apertura a la Trascendencia</b><em>Sueño:</em> Comunidad arraigada en Jesucristo y su Buena Noticia, apasionada por la vida plena y la Casa Común. <b>Nos impulsa</b> a provocar encuentros vivos con Dios y dar sentido basal a toda misión.</li>
          <li style="--c:${COL.a2}"><b>2 · Cuidado de la Fraternidad</b><em>Sueño:</em> Comunidades fraternas en diálogo intercultural e intergeneracional que valoran la diversidad. <b>Nos impulsa</b> a cuidar vínculos, sanar heridas, prevenir abusos y acoger con confianza.</li>
          <li style="--c:${COL.a1}"><b>3 · Audacia Transformadora (¡Anunciado!)</b><em>Sueño:</em> Acción misionera encarnada que se conmueve ante la realidad y se compromete con las periferias. <b>Nos impulsa</b> a salir del anquilosamiento hacia la creatividad del Espíritu.</li>
        </ul>`
    }),
    splash({
      bg: 'linear-gradient(160deg,#EDE9FE 0%,#DBEAFE 52%,#FFE4E6 100%)',
      kicker: 'Síntesis Interactiva', title: 'Los 3 Ejes del Sueño Capitular', sub: 'Toca cada tarjeta para leer el sueño completo, su sentido y su impulso.', titlePos: 'top',
      inner: `<div class="q4">
        <button data-pop="h-eje1" style="--c:${COL.c}">${E('open_book')}<span>1 · Apertura a la Trascendencia</span></button>
        <button data-pop="h-eje2" style="--c:${COL.a2}">${E('heart_hands')}<span>2 · Cuidado de la Fraternidad</span></button>
        <button data-pop="h-eje3" style="--c:${COL.a1}">${E('fire')}<span>3 · Audacia Transformadora ★</span></button>
        <button data-pop="m-disc" style="--c:${COL.p}">${E('dove')}<span>Discernimiento Sinodal</span></button>
      </div>`, hint: false
    }),
    text({
      kicker: 'Identidad Cordimariana en Diálogo', title: 'Los 3 Ejes, nuestro PEI y CASA', icon: 'school', color: COL.s,
      lead: 'En el Colegio Corazón de María, el Sueño Capitular dialoga con la Oración Apostólica de Claret y el Proyecto Educativo.',
      body:
        P(`Nuestro lema PEI —<b>«Educar con Audacia, para Arraigar en Cristo»</b>— y nuestro sello —<b>«Formación Cordimariana Integral para la Transformación Social»</b>— unen ya la raíz espiritual (Eje 1) con la transformación valiente (Eje 3), sostenidas en la cultura del buen trato (Eje 2).`) +
        `<ul class="verbmap">
          <li style="--c:${COL.c}"><b>Conocer y Alabar → Eje 1 (Trascendencia)</b>Aprender fe y razón, leer la Palabra y celebrar la presencia de Dios en la vida.</li>
          <li style="--c:${COL.a2}"><b>Amar → Eje 2 (Fraternidad)</b>Cuidar los vínculos, la interioridad afectiva y la escucha comunitaria.</li>
          <li style="--c:${COL.a1}"><b>Servir → Eje 3 (Audacia Transformadora)</b>Comprometer el aprendizaje con las periferias y el cambio social.</li>
        </ul>`
    }),
    splash({
      bg: 'linear-gradient(170deg,#FFF6E0 0%,#FFE3EC 52%,#E4E8FF 100%)',
      kicker: 'Espiritualidad Claretiana · Autobiografía n. 233', title: 'Oración Apostólica en clave de Ejes', titlePos: 'top',
      inner: `<blockquote class="prayer">Señor y Padre mío,<br>que te <span role="button" tabindex="0" class="term c" data-pop="h-eje1">conozca</span> y te haga conocer (Eje 1 · Trascendencia).<br>Que te <span role="button" tabindex="0" class="term a2" data-pop="h-eje2">ame</span> y te haga amar (Eje 2 · Fraternidad).<br>Que te <span role="button" tabindex="0" class="term a1" data-pop="h-eje3">sirva</span> y te haga servir (Eje 3 · Audacia).<br>Que te <span role="button" tabindex="0" class="term s" data-pop="m-casa">alabe</span> y te haga alabar<br>por todas las criaturas. Amén.</blockquote>
      <div class="casa-blocks small">
        <button class="cblock" style="--c:${COL.c}" data-pop="h-eje1"><b>2</b><span>Trascendencia</span></button>
        <button class="cblock" style="--c:${COL.a2}" data-pop="h-eje2"><b>0</b><span>Fraternidad</span></button>
        <button class="cblock" style="--c:${COL.a1}" data-pop="h-eje3"><b>2</b><span>Audacia</span></button>
        <button class="cblock" style="--c:${COL.s}" data-pop="h-sueno"><b>7</b><span>Misión</span></button>
      </div>`, hint: false
    }),
    text({
      kicker: 'Convocados por la Misión, 34', title: '¿Para quiénes soñamos?', icon: 'globe_showing_americas', color: COL.a1,
      lead: 'Los tres ejes convergen en los sujetos preferenciales que atraviesan toda nuestra vida en misión.',
      body:
        `<div class="quote-box" style="--c:${COL.a1}">«Los sujetos preferenciales que atraviesan nuestra vida en misión seguirán siendo: los pobres y su justicia; los jóvenes y sus proyectos de vida; las familias y sus nuevas configuraciones. Todos siendo un Pueblo, habitando una Casa Común que clama gestos proféticos de esperanza.»<cite>Convocados por la misión, 34</cite></div>` +
        `<ul class="ticks">
          <li><b>Los pobres y su justicia:</b> no solo asistidos, sino reconocidos en su dignidad y derechos.</li>
          <li><b>Los jóvenes y sus proyectos de vida:</b> acompañados en sus búsquedas vocacionales y protagonismo.</li>
          <li><b>Las familias y la Casa Común:</b> acogidas en su realidad plural y comprometidas con el cuidado de la tierra.</li>
        </ul>`
    }),
    charPage({
      bg: 'linear-gradient(160deg,#FFF1F2 0%,#E0F2FE 55%,#FEF3C7 100%)',
      kicker: 'Guía Espiritual · Corazón de María', title: 'María, Madre y Maestra', sub: 'Modelo de escucha creyente, fraternidad compasiva y audacia creativa.',
      img: 'char-maria.png',
      capTitle: 'Creativos en la cercanía, compasión y ternura',
      capSub: 'Ella une los 3 ejes: escucha la Palabra (1), acoge al pueblo (2) y transforma desde su Corazón (3).',
      hots: [hot(24, 34, 'ma-corazon', 'Corazón Ardiente'), hot(74, 42, 'ma-espada', 'Fortaleza'), hot(26, 68, 'ma-rosas', 'Alianza')]
    }),
    splash({
      bg: 'linear-gradient(160deg,#F5F3FF 0%,#FFF1F2 55%,#FFFBEB 100%)',
      kicker: 'Camino del Flipbook', title: 'De la Raíz a la Audacia Transformadora', sub: 'Los ejes no compiten: se sostienen mutuamente para lanzar la misión.', titlePos: 'top',
      inner: `<div class="matrix">
        <button class="card" data-pop="h-eje1" style="--c:${COL.c}">${E('open_book')}<span><b>1 · Apertura a la Trascendencia</b><small>Raíz en Cristo y la Palabra</small></span></button>
        <i>+</i>
        <button class="card" data-pop="h-eje2" style="--c:${COL.a2}">${E('heart_hands')}<span><b>2 · Cuidado de la Fraternidad</b><small>Vínculos sanos y comunión diversa</small></span></button>
        <i>↓</i>
        <button class="card" data-pop="h-eje3" style="--c:${COL.a1}">${E('fire')}<span><b>3 · Audacia Transformadora</b><small>¡Salida creativa que transforma!</small></span></button>
      </div>`, hint: false
    }),
    back(b)
  ];
  b.tabs = [{ l: 'Discernir', p: 1 }, { l: '3 Sueños', p: 2 }, { l: 'Mapa Ejes', p: 3 }, { l: 'Sujetos', p: 6 }, { l: 'María', p: 7 }];
  BOOKS.push(b);
}

/* ---------------- CAPÍTULO 2: EJE 1 · APERTURA A LA TRASCENDENCIA ---------------- */
{
  const b = {
    id: 'trascendencia', n: 2, img: 'cover-2-trascendencia.svg', color: COL.c,
    badge: 'Capítulo 2 · Primer Eje',
    title: 'Apertura a la Trascendencia',
    sub: 'Primer sueño capitular · Encuentro con Jesucristo y la Buena Noticia',
    backNote: 'Sin raíz en Jesucristo, la audacia pierde su fuego y su sentido'
  };
  b.pages = [
    cover(b),
    text({
      kicker: 'Eje 1 del Sueño Capitular', title: 'Arraigados en Jesucristo y el Reino', icon: 'open_book', color: COL.c,
      lead: 'Los tres ejes se articulan desde esta raíz: sin Trascendencia no hay Fraternidad profunda ni Audacia evangélica.',
      body:
        ejeRibbon(1) +
        `<div class="quote-box" style="--c:${COL.c}">«Soñamos una comunidad provincial arraigada en Jesucristo y su Buena Noticia que, al estilo de Claret, se enciende en la pasión por la vida plena de la humanidad y de la Casa Común.»<cite>Primer Sueño Capitular · Convocados por la Misión</cite></div>` +
        `<div class="quote-box" style="--c:${COL.p}">«La apertura a la trascendencia es un modo de provocar, en nuestra misión, un encuentro con Jesucristo y la Buena Noticia del Reino. Este es el elemento basal e irrenunciable por el cual adquiere sentido nuestra vida misionera convocada y enviada a anunciar la Vida.»<cite>Ejes transversales para la evangelización</cite></div>`
    }),
    text({
      kicker: 'Sentido e Impulso del Primer Eje', title: '¿Qué se entiende y a qué nos impulsa?', icon: 'candle', color: COL.c,
      body:
        `<h3>¿Qué se entiende por este eje?</h3>` +
        P(`No es un barniz religioso ni actos aislados de piedad. Es <b>provocar en toda nuestra misión</b> —clases, patios, tutorías, pastoral y gestión— un encuentro real con Jesucristo y su Reino, reconociéndolo como el <b>elemento basal e irrenunciable</b> que da alma a todo lo que hacemos.`) +
        `<h3>¿A qué nos impulsa hoy?</h3>` +
        `<ul class="ticks">
          <li><b>Superar el activismo funcional:</b> recordar que anunciamos la Vida y no solo cumplimos un calendario.</li>
          <li><b>Cuidar la escucha interior:</b> abrir pausas de oración, silencio, Lectio divina y discernimiento en la fe.</li>
          <li><b>Encender la pasión por la humanidad:</b> quien se arraiga en Cristo se abre con fraternidad (Eje 2) y sale con audacia (Eje 3).</li>
        </ul>`
    }),
    charPage({
      bg: 'linear-gradient(160deg,#DBEAFE 0%,#E0F2FE 55%,#FEF9C3 100%)',
      kicker: 'Testigo de Trascendencia · 1807–1870', title: 'San Antonio María Claret', sub: 'Enraizado en la Palabra para iluminar el mundo por todos los medios.',
      img: 'char-claret-1.png',
      capTitle: '«Que te conozca y te haga conocer»',
      capSub: 'Claret vivió la Apertura a la Trascendencia como fuego interior que sostenía sus largas jornadas de misión.',
      hots: [hot(22, 32, 'cl-conocer', 'Oración Apostólica'), hot(74, 38, 'cl-lampara', 'Lámpara Viva'), hot(24, 64, 'cl-medios', 'Medios Posibles')]
    }),
    splash({
      bg: 'linear-gradient(165deg,#EFF6FF 0%,#E0F2FE 55%,#F5F3FF 100%)',
      kicker: 'Mediaciones Escolares del Eje 1', title: 'Cuatro caminos de encuentro', sub: 'Toca cada ámbito para ver cómo se concreta la Apertura a la Trascendencia.', titlePos: 'top',
      inner: `<div class="finds">
        <button data-pop="t-palabra" style="--c:${COL.c}">${E('open_book')}<b>Palabra</b><span>Encuentro con el Evangelio</span></button>
        <button data-pop="t-oracion" style="--c:${COL.a2}">${E('candle')}<b>Interioridad</b><span>Silencio, Lectio y Oratorios</span></button>
        <button data-pop="t-liturgia" style="--c:${COL.p}">${E('musical_notes')}<b>Celebración</b><span>Signos vivos y con sentido</span></button>
        <button data-pop="t-vocacion" style="--c:${COL.s}">${E('compass')}<b>Sentido</b><span>Discernimiento y proyecto</span></button>
      </div>`, hint: false
    }),
    text({
      kicker: 'Para Profundizar · Ejes Pastorales', title: 'Discernir la Trascendencia en comunidad', icon: 'magnifying_glass_tilted_left', color: COL.p,
      lead: 'La pregunta oficial de profundización desafía cada proyecto educativo y pastoral.',
      body:
        `<div class="quote-box" style="--c:${COL.c}">«¿Consideras que se está posibilitando una apertura a la trascendencia en nuestros apostolados?»<cite>Para profundizar · Ejes Pastorales</cite></div>` +
        `<ul class="cards4">
          <li style="--c:${COL.c}"><b>En la sala de clases</b>¿Dialogan la fe, la ciencia, la cultura y las preguntas profundas de los jóvenes?</li>
          <li style="--c:${COL.p}"><b>En las celebraciones</b>¿Ayudamos a comprender el sentido de los signos o repetimos rutinas vacías?</li>
          <li style="--c:${COL.s}"><b>Hacia los otros dos ejes</b>Una fe viva nos vuelve hermanos cercanos (Eje 2) y misioneros audaces (Eje 3).</li>
        </ul>`
    }),
    text({
      kicker: 'Clave Bíblica y Claretiana', title: 'No extingan la acción del Espíritu', icon: 'sun', color: COL.a2,
      body:
        `<div class="quote-box" style="--c:${COL.a2}">«Estén siempre alegres. Oren sin cesar. Den gracias a Dios en toda ocasión... No extingan la acción del Espíritu; no desprecien las profecías; examínenlo todo y quédense con lo bueno.»<cite>1 Tesalonicenses 5, 16-21 · Cordiales desde su Corazón</cite></div>` +
        P(`Desde <em>Definiciones para una misión claretiana</em>, este eje se cultiva especialmente <b>en lo oportuno, con discernimiento</b>: centrados en la Palabra, para expandir la mirada y abrir la puerta al cuidado fraterno y a la audacia transformadora.`)
    }),
    back(b)
  ];
  b.tabs = [{ l: 'Sueño 1', p: 1 }, { l: 'Impulso', p: 2 }, { l: 'Claret', p: 3 }, { l: 'Caminos', p: 4 }, { l: 'Profundizar', p: 5 }];
  BOOKS.push(b);
}

/* ---------------- CAPÍTULO 3: EJE 2 · CUIDADO DE LA FRATERNIDAD ---------------- */
{
  const b = {
    id: 'fraternidad', n: 3, img: 'cover-3-fraternidad.svg', color: COL.a2,
    badge: 'Capítulo 3 · Segundo Eje',
    title: 'Cuidado de la Fraternidad',
    sub: 'Segundo sueño capitular · Comunión, vínculos sanos y cordialidad',
    backNote: 'Cuidar los vínculos, sanar heridas y acoger la riqueza de la diversidad'
  };
  b.pages = [
    cover(b),
    text({
      kicker: 'Eje 2 del Sueño Capitular', title: 'Comunidades que cuidan los vínculos', icon: 'heart_hands', color: COL.a2,
      lead: 'Arraigados en Cristo (Eje 1), el Segundo Eje teje vínculos sanos y fraternos que preparan la Audacia Transformadora (Eje 3).',
      body:
        ejeRibbon(2) +
        `<div class="quote-box" style="--c:${COL.a2}">«Soñamos comunidades que cuidan y cultivan la fraternidad en diálogo intercultural e intergeneracional, valorando la riqueza de la diversidad.»<cite>Segundo Sueño Capitular · Convocados por la Misión</cite></div>` +
        `<div class="quote-box" style="--c:${COL.a1}">«El cuidado de la fraternidad es una invitación a poner énfasis en la profecía de la comunión con gestos concretos de confianza y acompañamiento. Con este eje se contempla la necesidad del cuidado de los vínculos en diversos niveles de nuestra vida, para sanar heridas del pasado y prevenir abusos de diversa índole en el futuro.»<cite>Ejes transversales para la evangelización</cite></div>`
    }),
    text({
      kicker: 'Sentido e Impulso del Segundo Eje', title: '¿Qué se entiende y a qué nos impulsa?', icon: 'handshake', color: COL.a2,
      body:
        `<h3>¿Qué se entiende por este eje?</h3>` +
        P(`Es hacer visible la <b>profecía de la comunión</b> en medio de una cultura fragmentada: no solo «llevarse bien», sino asumir responsabilidad ética y afectiva sobre cómo nos tratamos, escuchamos y acompañamos.`) +
        `<h3>¿A qué nos impulsa hoy?</h3>` +
        `<ul class="ticks">
          <li><b>Gestos concretos de confianza:</b> pasar del discurso a la escucha empática entre estudiantes, educadores y familias.</li>
          <li><b>Sanar heridas y prevenir abusos:</b> construir ambientes seguros, justos y protectores en todos los niveles.</li>
          <li><b>Valorar la diversidad:</b> abrir diálogo intercultural e intergeneracional sin prejuicios ni exclusiones.</li>
        </ul>`
    }),
    text({
      kicker: 'Cordiales desde su Corazón', title: 'Cordialidad misionera sin corazas', icon: 'red_heart', color: COL.a1,
      lead: 'La cordialidad claretiana rechaza la indiferencia y humaniza cada encuentro educativo y pastoral.',
      body:
        `<div class="quote-box" style="--c:${COL.a1}">«La cordialidad se refiere a la relación afectuosa con las personas con quienes nos comunicamos. Un misionero no puede ser una persona sin entrañas, sin corazón, embutida en una coraza de seca indiferencia y atenida a una relación puramente funcional. No es el arte apropiado de transmitir el evangelio.»<cite>Pablo Largo, CMF · Cordiales desde su Corazón</cite></div>` +
        P(`En clave de <b>1 Tes. 5, 15</b> —<em>«Procuren que nadie devuelva mal por mal; esfuércense por hacer siempre el bien entre ustedes y con todo el mundo»</em>—, el cuidado de la fraternidad convierte al colegio en una casa donde nadie sobra ni queda herido.`)
    }),
    charPage({
      bg: 'linear-gradient(160deg,#FEF3C7 0%,#FFE4E6 55%,#ECFDF5 100%)',
      kicker: 'Testigo de Cercanía · 1844–1904', title: 'Ven. P. Mariano Avellana, CMF', sub: 'Apóstol del Norte y patrono de nuestra Fundación Educacional.',
      img: 'char-mariano.png',
      capTitle: 'Fortaleza profética, dulzura y compasión',
      capSub: 'Recorrió pueblos mineros y hospitales del norte chileno haciendo del cuidado de los vínculos un evangelio cercano.',
      hots: [hot(22, 34, 'mr-norte', 'Norte Minero'), hot(74, 38, 'mr-dulzura', 'Compasión'), hot(26, 68, 'mr-fund', 'Fundación CODEMA')]
    }),
    splash({
      bg: 'linear-gradient(160deg,#FFFBEB 0%,#FFF1F2 55%,#E0F2FE 100%)',
      kicker: 'Rostros de la Comunión', title: 'Cuidar la diversidad que nos enriquece', sub: 'Toca cada rostro para profundizar en el compromiso comunitario.', titlePos: 'top',
      inner: `<div class="triad">
        <button class="card" data-pop="f-inter" style="--c:${COL.t}">${E('rainbow')}<b>Interculturalidad</b><small>Pueblos y migrantes</small></button>
        <button class="card" data-pop="f-gener" style="--c:${COL.s}">${E('busts_in_silhouette')}<b>Intergeneracional</b><small>Puentes de edad</small></button>
        <button class="card" data-pop="f-buentrato" style="--c:${COL.a2}">${E('check_mark_button')}<b>Ambientes Seguros</b><small>Sanar y prevenir</small></button>
        <button class="card" data-pop="f-familias" style="--c:${COL.a1}">${E('heart_hands')}<b>Familias Diversas</b><small>Acogida sin juicios</small></button>
      </div>`
    }),
    text({
      kicker: 'Para Profundizar · Puente hacia el Tercer Eje', title: '¿Cómo cuidamos nuestra fraternidad?', icon: 'speech_balloon', color: COL.s,
      body:
        `<div class="quote-box" style="--c:${COL.a2}">«¿Cómo cuidamos la fraternidad en nuestras comunidades en la diversidad de sus rostros?»<cite>Para profundizar · Ejes Pastorales</cite></div>` +
        P(`Esta pregunta invita a mirar nuestras relaciones cotidianas: cómo resolvemos conflictos, cómo integramos al nuevo, cómo acompañamos a quien sufre en silencio.`) +
        P(`Y aquí nace el puente decisivo hacia el <b>gran anuncio</b> de esta presentación: una comunidad arraigada en Cristo (<b>Eje 1</b>) y sanada en la fraternidad (<b>Eje 2</b>) no se encierra a protegerse a sí misma —¡se lanza en salida con <b>Audacia Transformadora (Eje 3)</b>!`)
    }),
    back(b)
  ];
  b.tabs = [{ l: 'Sueño 2', p: 1 }, { l: 'Impulso', p: 2 }, { l: 'Cordialidad', p: 3 }, { l: 'P. Mariano', p: 4 }, { l: 'Profundizar', p: 6 }];
  BOOKS.push(b);
}

/* ---------------- CAPÍTULO 4: ¡GRAN ANUNCIO! EJE 3 · AUDACIA TRANSFORMADORA ---------------- */
{
  const b = {
    id: 'audacia', n: 4, img: 'cover-4-audacia.svg', color: COL.a1,
    badge: 'Capítulo 4 · ¡ANUNCIO CENTRAL!',
    title: 'Audacia Transformadora',
    sub: 'Tercer Eje del Sueño Capitular · Salida valiente y creatividad del Espíritu',
    backNote: '¡Salir del anquilosamiento para transformar el mundo con creatividad!'
  };
  b.pages = [
    cover(b),
    text({
      kicker: '¡Presentamos el Tercer Eje del Sueño Capitular!', title: 'El Anuncio de la Audacia Transformadora', icon: 'fire', color: COL.a1,
      lead: 'Tras arraigarnos en la Trascendencia (1) y cuidar la Fraternidad (2), hoy anunciamos con fuerza el Eje 3: Audacia Transformadora.',
      body:
        ejeRibbon(3) +
        `<div class="quote-box" style="--c:${COL.a1}">«Soñamos una acción misionera encarnada, que se conmueve ante la realidad, y se compromete audazmente con las periferias, para la transformación del mundo según el designio de Dios.»<cite>Tercer Sueño Capitular · Convocados por la Misión [30]–[53]</cite></div>` +
        P(`Los dos primeros ejes no son metas cerradas: nos preparan para este tercer movimiento. Si la Trascendencia nos da fuego interior y la Fraternidad nos da cuerpo unido, la <b>Audacia Transformadora</b> nos pone en camino hacia donde la vida clama transformación.`)
    }),
    text({
      kicker: 'Definición Oficial · Ejes Pastorales', title: '¿Qué se entiende por Audacia Transformadora?', icon: 'rocket', color: COL.a1,
      body:
        `<div class="quote-box" style="--c:${COL.a1}">«Con la audacia transformadora renovamos el compromiso eclesial de una conversión pastoral capaz de producir cambios significativos. Es un movimiento de salida, desde los espacios de conservación o anquilosamiento, para abrirnos a la creatividad del Espíritu en nuestras posiciones misioneras.»<cite>Ejes transversales para la evangelización</cite></div>` +
        `<ul class="cards4">
          <li style="--c:${COL.a1}"><b>Conversión pastoral real</b>No es repetir lo de siempre con nuevo nombre, sino producir cambios significativos que toquen la vida.</li>
          <li style="--c:${COL.a2}"><b>Salir del anquilosamiento</b>Dejar atrás zonas de mera conservación, miedo al ensayo o estructuras rígidas que ya no evangelizan.</li>
          <li style="--c:${COL.p}"><b>Creatividad del Espíritu</b>Abrirnos a lenguajes nuevos, alianzas inéditas y gestos valientes en cada escuela, parroquia o posición.</li>
        </ul>`
    }),
    splash({
      bg: 'linear-gradient(160deg,#FFE4E6 0%,#FFF3D6 52%,#EDE9FE 100%)',
      kicker: 'Cuatro Rupturas Creativas', title: 'De la conservación a la Audacia', sub: 'Toca cada desplazamiento para descubrir el giro pastoral que anunciamos.', titlePos: 'top',
      inner: `<div class="t11">
        <button data-pop="au-rupt1" style="--c:${COL.a1}">${E('fire')}<b>Creatividad</b><small>Espíritu vs. rutina</small><em>Superar el «siempre se hizo así» para ensayar respuestas vivas.</em></button>
        <button data-pop="au-rupt2" style="--c:${COL.c}">${E('rocket')}<b>En salida</b><small>Periferias vs. encierro</small><em>Ir al encuentro de fronteras sociales, juveniles y digitales.</em></button>
        <button data-pop="au-rupt3" style="--c:${COL.p}">${E('compass')}<b>Conversión</b><small>Cambio real vs. maquillaje</small><em>Transformar estructuras, tiempos y estilos pastoral-educativos.</em></button>
        <button data-pop="au-rupt4" style="--c:${COL.s}">${E('seedling')}<b>Transformación</b><small>Justicia vs. asistencialismo</small><em>Sello Cordimariano: formar agentes activos de cambio social.</em></button>
      </div>`, hint: false
    }),
    text({
      kicker: '¿A qué nos impulsa este Tercer Eje?', title: 'Una misión encarnada que se conmueve', icon: 'sparkles', color: COL.p,
      lead: 'La Audacia Transformadora nos impulsa a pasar de ideas declaradas a decisiones audaces en la escuela y el territorio.',
      body:
        `<ul class="ticks">
          <li><b>Conmoverse ante la realidad:</b> mirar sin anestesia las heridas de Antofagasta, las soledades juveniles, la migración y el extractivismo.</li>
          <li><b>Repensar el aula y la pastoral:</b> conectar lo que enseñamos con el Aprendizaje-Servicio, la justicia y el protagonismo estudiantil.</li>
          <li><b>Renovar lenguajes misioneros:</b> habitar la cultura digital, el arte, el deporte y las plazas con propuestas creativas.</li>
          <li><b>Articular redes vivas:</b> caminar en sinodalidad entre colegio, familias, parroquia, exalumnos y red claretiana global.</li>
        </ul>`
    }),
    charPage({
      bg: 'linear-gradient(160deg,#FFE4E6 0%,#FEF3C7 55%,#FFE4B5 100%)',
      kicker: 'Fuego del Espíritu · Eje 3', title: 'Claret, Audacia en Salida', sub: 'La creatividad misionera nace de un corazón encendido por el Espíritu Santo.',
      img: 'char-claret-4.png',
      capTitle: '«La eficacia del amor lo transforma todo»',
      capSub: 'Con la llama en las manos, Claret recuerda que la audacia brota de la docilidad valiente al Espíritu.',
      hots: [hot(24, 34, 'cl4-fuego', 'Fuego del Espíritu'), hot(74, 48, 'cl4-salida', 'Sin Fronteras')]
    }),
    text({
      kicker: 'Opciones Concretas · Convocados por la Misión', title: 'Rostros que reclaman Audacia hoy', icon: 'handshake', color: COL.s,
      body:
        `<ul class="cards4">
          <li style="--c:${COL.s}"><b>Pobres, periferias y justicia</b>Pasar de campañas esporádicas a proyectos de Aprendizaje-Servicio, economía solidaria y defensa de la dignidad humana.</li>
          <li style="--c:${COL.c}"><b>Jóvenes y proyectos de vida</b>Abrir comunidades juveniles audaces, escucha vocacional y liderazgo estudiantil real.</li>
          <li style="--c:${COL.a1}"><b>Familias y diversidades</b>Generar mesas de acogida intercultural donde ninguna historia quede fuera.</li>
          <li style="--c:${COL.a2}"><b>Casa Común en el Norte</b>Educar en ecología integral, conciencia hídrica y cuidado del desierto y borde costero.</li>
        </ul>`
    }),
    charPage({
      bg: 'linear-gradient(160deg,#DBEAFE 0%,#FFE4E6 52%,#FEF9C3 100%)',
      kicker: 'Mascota CODEMA · Creatividad y Garra', title: 'Codili en Modo Audacia', sub: '¡Nuestro puma da el salto hacia el Tercer Eje con toda la comunidad escolar!',
      img: 'char-codi-2.png',
      capTitle: '¡Juntos pasamos la página hacia la transformación!',
      capSub: 'Codili anima a estudiantes y educadores a vivir el lema «Educar con Audacia, para Arraigar en Cristo».',
      cta: true,
      hots: [hot(18, 28, 'cd-joven', 'Juventud'), hot(82, 28, 'cd-ciber', 'Cibermisión'), hot(20, 68, 'cd-aps', 'Servicio ApS'), hot(80, 68, 'cd-casa', 'Casa Común')]
    }),
    text({
      kicker: 'Para Profundizar · Pregunta Central del Anuncio', title: '¿Qué modos perimidos debemos transformar?', icon: 'key', color: COL.a1,
      lead: 'La tercera pregunta capitular interpela directamente nuestras prácticas actuales.',
      body:
        `<div class="quote-box" style="--c:${COL.a1}">«¿Qué necesitamos hacer para que la audacia misionera pueda transformar modos, esquemas y/o estilos perimidos en la misión?»<cite>Para profundizar · Ejes Pastorales</cite></div>` +
        `<ol class="num">
          <li><b>Identificar</b> qué prácticas repetimos por costumbre pero ya no despiertan vida ni encuentro.</li>
          <li><b>Ensayar con valentía</b> un cambio significativo este año, cuidando siempre la Trascendencia (Eje 1) y la Fraternidad (Eje 2).</li>
          <li><b>Evaluar en comunidad</b> si nuestros proyectos realmente conmueven y sirven a los sujetos preferenciales.</li>
        </ol>`
    }),
    back(b)
  ];
  b.tabs = [{ l: '¡Anuncio!', p: 1 }, { l: 'Qué es', p: 2 }, { l: 'Rupturas', p: 3 }, { l: 'Claret', p: 5 }, { l: 'Codili', p: 7 }, { l: 'Pregunta', p: 8 }];
  BOOKS.push(b);
}

/* ---------------- CAPÍTULO 5: DEFINICIONES PARA UNA MISIÓN AUDAZ ---------------- */
{
  const b = {
    id: 'definiciones', n: 5, img: 'cover-5-definiciones.svg', color: COL.s,
    badge: 'Capítulo 5 · Estilo Claretiano',
    title: 'Definiciones para la Misión',
    sub: 'Urgente con atención · Oportuno con discernimiento · Eficaz con creatividad',
    backNote: 'Atención, discernimiento y creatividad al servicio de los 3 Ejes'
  };
  b.pages = [
    cover(b),
    text({
      kicker: 'Definiciones para una Misión Claretiana', title: 'El arte de encarnar los 3 Ejes', icon: 'gear', color: COL.s,
      lead: 'Para que los 3 sueños no queden en palabras, Claret nos lega tres definiciones operativas de misión.',
      body:
        ejeRibbon(0) +
        P(`¿Cómo mantener unidos la <b>Apertura a la Trascendencia</b> (Eje 1), el <b>Cuidado de la Fraternidad</b> (Eje 2) y la <b>Audacia Transformadora</b> (Eje 3) en el día a día?`) +
        P(`El documento <em>Definiciones para una misión claretiana</em> resume el talante de San Antonio María Claret en tres binomios fecundos: <b>urgencia con atención</b>, <b>oportunidad con discernimiento</b> y <b>eficacia con creatividad</b>.`)
    }),
    text({
      kicker: 'Definición 1 · En lo Urgente', title: 'Disponibilidad con atención', icon: 'bell', color: COL.a2,
      body:
        `<div class="quote-box" style="--c:${COL.a2}">«En Claret, la urgencia fue sinónimo de disponibilidad y apertura. La atención, por su parte, el medio para centrar la mirada y percibir las llamadas de Dios en la vida del mundo.»<cite>Definiciones para una misión claretiana</cite></div>` +
        P(`La prisa ciega nos agota; en cambio, la <b>urgencia atenta</b> une contemplación (Eje 1) y cercanía (Eje 2) para no pasar de largo ante quien sufre.`) +
        `<ul class="ticks"><li>Percibir qué necesita hoy cada estudiante y familia antes de hablar.</li><li>Estar disponibles para las llamadas reales de Dios en la historia.</li></ul>`
    }),
    text({
      kicker: 'Definición 2 · En lo Oportuno', title: 'Gestos oportunos con discernimiento', icon: 'compass', color: COL.c,
      body:
        `<div class="quote-box" style="--c:${COL.c}">«Claret forjó su misión en gestos oportunos según las necesidades de su gente y de su tiempo. Gracias al discernimiento, siempre centrado en la Palabra, expandió su mirada y procuró la felicidad de los demás.»<cite>Definiciones para una misión claretiana</cite></div>` +
        P(`La <b>Audacia Transformadora (Eje 3)</b> no es improvisación impulsiva: discierne en comunidad qué gesto es oportuno hoy, iluminado por el Evangelio y atento al cuidado fraterno (Eje 2).`)
    }),
    text({
      kicker: 'Definición 3 · En lo Eficaz', title: 'La creatividad del único amor', icon: 'sparkles', color: COL.a1,
      body:
        `<div class="quote-box" style="--c:${COL.a1}">«Para Claret, la eficacia del amor a Dios y al prójimo, vividos como un único amor, fue una fuerza capaz de transformarlo todo. Por ello, se sirvió de su creatividad para dar respuestas acordes a ese amor y así provocar encuentros de Vida.»<cite>Definiciones para una misión claretiana</cite></div>` +
        P(`He aquí el corazón de la <b>Audacia Transformadora</b>: amar a Dios (Trascendencia) y al prójimo (Fraternidad) como un solo amor que inventa respuestas audaces para provocar encuentros de Vida.`)
    }),
    splash({
      bg: 'linear-gradient(160deg,#ECFDF5 0%,#EFF6FF 55%,#FFF1F2 100%)',
      kicker: 'Tres Motores Claretianos', title: 'Atención · Discernimiento · Creatividad', sub: 'Toca cada motor para leer su texto completo y su enlace con los 3 ejes.', titlePos: 'top',
      inner: `<div class="levels">
        <button class="card" data-pop="df-urgente" style="--c:${COL.a2}">${E('bell')}<span><b>En lo Urgente → con Atención</b><small>Disponibilidad para percibir las llamadas de Dios (Eje 1 + 3)</small></span></button>
        <button class="card" data-pop="df-oportuno" style="--c:${COL.c}">${E('compass')}<span><b>En lo Oportuno → con Discernimiento</b><small>Centrados en la Palabra para buscar el bien común (Eje 1 + 2)</small></span></button>
        <button class="card" data-pop="df-eficaz" style="--c:${COL.a1}">${E('sparkles')}<span><b>En lo Eficaz → con Creatividad</b><small>Fuerza transformadora del amor en salida audaz (Eje 3)</small></span></button>
      </div>`
    }),
    text({
      kicker: 'Del Carisma Vivido al Proyecto Audaz', title: 'Horizonte práctico en nuestro Colegio', icon: 'rocket', color: COL.p,
      lead: 'Al unir estos 3 ejes y definiciones, nuestra escuela pasa de la conservación a proyectos transformadores.',
      body:
        `<ul class="cards4">
          <li style="--c:${COL.c}"><b>Eje 1 en acción</b>Oración matutina con sentido, Lectio juvenil, clases que dialogan fe-cultura y celebración mistagógica.</li>
          <li style="--c:${COL.a2}"><b>Eje 2 en acción</b>Cultura del buen trato, prevención, mesas interculturales y acompañamiento cordial a las familias.</li>
          <li style="--c:${COL.a1}"><b>Eje 3 en acción</b>Aprendizaje-Servicio en fronteras reales, cuidado ecológico del desierto/mar y Cibermisioneros creativos.</li>
        </ul>`
    }),
    back(b)
  ];
  b.tabs = [{ l: 'Marco', p: 1 }, { l: 'Urgente', p: 2 }, { l: 'Oportuno', p: 3 }, { l: 'Eficaz', p: 4 }, { l: 'Motores', p: 5 }, { l: 'Práctica', p: 6 }];
  BOOKS.push(b);
}

/* ---------------- CAPÍTULO 6: ORACIÓN, GUÍAS Y ENVÍO ---------------- */
{
  const b = {
    id: 'envio', n: 6, img: 'cover-6-envio.svg', color: COL.t,
    badge: 'Capítulo 6 · Síntesis y Envío',
    title: 'Cordiales y en Salida',
    sub: 'Oración comunitaria, nuestros guías y compromiso audaz CODEMA',
    backNote: '«Ser como una lámpara que enciende a otros» · ¡Con Audacia Transformadora!'
  };
  b.pages = [
    cover(b),
    text({
      kicker: 'Mapa Completo en una Mirada', title: 'Los 3 Sueños, Ejes y su Impulso', icon: 'scroll', color: COL.t, cols: 1,
      body:
        `<ul class="cards4">
          <li style="--c:${COL.c}"><b>Eje 1 · Apertura a la Trascendencia</b><em>Sueño:</em> Comunidad arraigada en Cristo apasionada por la vida plena y Casa Común. <b>Sentido:</b> Provocar encuentro con Jesús y el Reino (elemento basal). <b>Impulsa a:</b> Oración, Palabra, sentido y discernimiento.</li>
          <li style="--c:${COL.a2}"><b>Eje 2 · Cuidado de la Fraternidad</b><em>Sueño:</em> Comunidades fraternas en diálogo intercultural e intergeneracional. <b>Sentido:</b> Profecía de comunión, confianza y cuidado de vínculos. <b>Impulsa a:</b> Sanar heridas, prevenir abusos y cordialidad afectuosa.</li>
          <li style="--c:${COL.a1}"><b>Eje 3 · Audacia Transformadora (¡Eje Anunciado!)</b><em>Sueño:</em> Acción misionera encarnada comprometida con las periferias. <b>Sentido:</b> Conversión pastoral en salida desde el anquilosamiento. <b>Impulsa a:</b> Creatividad del Espíritu, justicia, ecología integral y cambios significativos.</li>
        </ul>`
    }),
    text({
      kicker: 'Cordiales desde su Corazón', title: 'Canto de Inicio y Clave de Vida', icon: 'musical_notes', color: COL.a2,
      body:
        `<div class="quote-box" style="--c:${COL.a2}">«Danos un corazón grande para amar. Danos un corazón fuerte para luchar. Hombres nuevos, creadores de la historia, constructores de nueva humanidad... amando sin fronteras, por encima de razas y lugar, al lado de los pobres, compartiendo con ellos techo y paz.»<cite>Canto de Inicio · Hombres Nuevos</cite></div>` +
        P(`Este canto resume el itinerario completo: pide un <b>corazón grande</b> (Trascendencia y Fraternidad) y un <b>corazón fuerte</b> para luchar al lado de los pobres y construir una humanidad nueva (Audacia Transformadora).`)
    }),
    splash({
      bg: 'linear-gradient(170deg,#FFF6E0 0%,#FFE4E6 50%,#E0F2FE 100%)',
      kicker: 'Oración Capitular · Cordiales desde su Corazón', title: 'Mi comunidad convocada por la misión', titlePos: 'top',
      inner: `<blockquote class="prayer">Señor y Padre mío, gracias porque nos convocas en comunidad de vida y misión. Regálanos la escucha atenta para <span role="button" tabindex="0" class="term c" data-pop="or-eje1">arraigarnos en el Evangelio</span>.<br>Permítenos crecer en el <span role="button" tabindex="0" class="term a2" data-pop="or-eje2">cuidado mutuo y la fraternidad</span> que acoge la diversidad.<br>Que tu Espíritu mueva el corazón para discernir una <span role="button" tabindex="0" class="term a1" data-pop="or-eje3">acción misionera encarnada</span>.<br>Acércanos a <span role="button" tabindex="0" class="term s" data-pop="or-maria">María, Madre y Maestra</span>, para ser creativos en cercanía, compasión y ternura que transforman el mundo. Amén.</blockquote>`,
      hint: false
    }),
    splash({
      bg: 'linear-gradient(160deg,#EFF6FF 0%,#FFF1F2 50%,#FEF3C7 100%)',
      kicker: 'Familia Carismática CODEMA', title: 'Quienes caminan con nosotros', sub: 'Toca cada figura para recordar su aporte a los 3 Ejes.', titlePos: 'top',
      inner: `<div class="char-quad">
        <button data-pop="g-claret" style="--c:${COL.c}"><img src="img/char-claret-1.png" alt="San Antonio María Claret"><b>P. Claret</b><small>Trascendencia y Audacia</small></button>
        <button data-pop="g-maria" style="--c:${COL.a1}"><img src="img/char-maria.png" alt="Corazón de María"><b>María</b><small>Ternura y Compasión</small></button>
        <button data-pop="g-mariano" style="--c:${COL.a2}"><img src="img/char-mariano.png" alt="P. Mariano Avellana"><b>P. Mariano</b><small>Vínculo y Cercanía</small></button>
        <button data-pop="g-codi" style="--c:${COL.t}"><img src="img/char-codi-1.png" alt="Codili el puma"><b>Codili 🐾</b><small>Alegría y Salida Audaz</small></button>
      </div>`, hint: false
    }),
    charPage({
      bg: 'linear-gradient(160deg,#E0F2FE 0%,#F5F3FF 52%,#FFE4E6 100%)',
      kicker: '¡En Movimiento con Codili!', title: 'Codili te invita a vivir el 3er Eje', sub: 'Nuestro puma saluda, anima y te acompaña al pasar cada hoja.',
      img: 'char-codi-2.png', video: true,
      capTitle: '¡A dar el salto hacia la Audacia Transformadora!',
      capSub: 'Con el Corazón de María en el pecho y la fuerza de toda la comunidad escolar.',
      cta: true, hint: false
    }),
    text({
      kicker: 'Mesa de Discernimiento · Ejes Pastorales', title: 'Nuestro compromiso hoy en comunidad', icon: 'check_mark_button', color: COL.a1,
      lead: 'Contemplando la vida y misión de nuestro colegio junto a los 3 ejes transversales:',
      body:
        `<ol class="num">
          <li><b>Apertura a la Trascendencia:</b> ¿Consideras que se está posibilitando un encuentro vivo con Jesucristo en nuestras aulas y apostolados?</li>
          <li><b>Cuidado de la Fraternidad:</b> ¿Cómo cuidamos los vínculos en nuestra comunidad en la diversidad de sus rostros y realidades?</li>
          <li><b>Audacia Transformadora (Anuncio 3er Eje):</b> ¿Qué necesitamos hacer hoy para que la audacia misionera transforme modos, esquemas y estilos perimidos?</li>
        </ol>` +
        P(`<em>«María de la Esperanza, Madre Virgen Misionera, acompáñanos a construir una comunidad audaz, fraterna y arraigada en Cristo.»</em>`)
    }),
    back(b)
  ];
  b.tabs = [{ l: 'Síntesis', p: 1 }, { l: 'Canto', p: 2 }, { l: 'Oración', p: 3 }, { l: 'Guías', p: 4 }, { l: 'Codili', p: 5 }, { l: 'Compromiso', p: 6 }];
  BOOKS.push(b);
}
