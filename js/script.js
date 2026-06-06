/**
 * ============================================================
 * SimuCrisis Bolivia — script.js v2.0
 * Programación Web I — Proyecto Final
 *
 * MEJORAS INCLUIDAS:
 *  1. Modo oscuro / claro con localStorage
 *  2. Bilingüe español / inglés (i18n)
 *  3. Gráficos Chart.js en todos los simuladores
 *  4. Contadores animados al mostrar resultados
 *  5. Historial de cálculos con localStorage (últimos 10)
 *  6. Estadísticas globales en vivo
 *  7. Formulario de feedback con estrellas
 *  8. Botón volver arriba
 *  9. Exportar / imprimir resultados
 * 10. Validaciones completas con mensajes claros
 * 11. Casos de estudio con carga automática
 * 12. Navegación responsiva con hamburger
 * ============================================================
 */

'use strict'; // Modo estricto: buena práctica de programación

// ============================================================
// DICCIONARIO DE TRADUCCIONES (i18n)
// ============================================================

/**
 * Objeto con todas las cadenas de texto en español e inglés.
 * Para agregar un idioma nuevo, añade otra clave aquí.
 */
const traducciones = {
  es: {
    nav_inicio:   'Inicio',
    nav_contexto: 'Contexto',
    nav_sims:     'Simuladores',
    nav_casos:    'Casos de estudio',
    nav_hist:     'Historial',
    nav_stats:    'Estadísticas',
    nav_conc:     'Conclusiones',
    nav_feed:     'Feedback',
    nav_imp:      'Impacto Total',
    nav_comp:     'Comparador',

    hero_badge:  'Proyecto Final · Programación Web I',
    hero_title1: 'Simulador de',
    hero_title2: 'Abastecimiento',
    hero_title3: 'y Economía Familiar',
    hero_desc:   'Herramienta educativa interactiva que calcula y visualiza cómo la escasez de carburante, el alza de precios, los bloqueos y el pánico colectivo afectan a las familias bolivianas.',

    stat1: '6 simuladores',
    stat2: 'Modelos matemáticos',
    stat3: 'Gráficos en vivo',
    stat4: 'Diseño responsivo',

    btn_explorar: 'Explorar simuladores ↓',
    btn_casos:    'Ver casos de estudio',
    btn_calc:     'Calcular',
    btn_limpiar:  'Limpiar',
    btn_export:   '🖨 Exportar',
    btn_add_prod: '+ Agregar producto',
    btn_add_item: '+ Agregar ítem',
    btn_enviar:   'Enviar feedback',
    btn_clear_hist: '🗑 Limpiar historial',
    btn_exp_hist:   '📥 Exportar historial',

    ctx_label: 'Contexto',
    ctx_title: '¿Por qué este simulador?',

    sim_label: 'Herramientas',
    sim_title: 'Elige un simulador',
    sim_desc:  'Selecciona el escenario, ingresa los datos y obtén resultados con gráficos interactivos.',

    tab1: 'Carburante',
    tab2: 'Precios',
    tab3: 'Transporte',
    tab4: 'Presupuesto',
    tab5: 'Escasez',
    tab6: 'Poder Adq.',

    casos_label: 'Verificación',
    casos_title: 'Casos de estudio para probar',
    casos_desc:  'Haz clic en cualquier caso para cargar los datos automáticamente y ejecutar el cálculo.',
    caso_cta:    'Cargar en simulador →',

    hist_label: 'Registro',
    hist_title: 'Historial de cálculos',
    hist_desc:  'Los últimos 10 cálculos realizados se guardan automáticamente.',
    hist_empty: 'Aún no hay cálculos. Usa cualquier simulador para que aparezcan aquí.',

    stats_label: 'Métricas',
    stats_title: 'Estadísticas de uso',
    stats_desc:  'Resumen acumulado de todos los cálculos realizados.',

    stat_lbl1: 'Simulaciones realizadas',
    stat_lbl2: 'Cálculos de carburante',
    stat_lbl3: 'Mayor pérdida calculada',
    stat_lbl4: 'Simulador más usado',
    stat_lbl5: 'Resultados críticos',
    stat_lbl6: 'Resultados normales',

    form_label: 'Matemáticas',
    form_title: 'Modelos matemáticos utilizados',

    conc_label: 'Reflexión',
    conc_title: 'Conclusiones',

    feed_label:    'Opinión',
    feed_title:    '¿Qué te pareció el simulador?',
    feed_desc:     'Tu opinión nos ayuda a mejorar.',
    feed_nom:      'Nombre (opcional)',
    feed_sim_lbl:  'Simulador que más usaste',
    feed_opt0:     'Selecciona uno...',
    feed_rating:   'Calificación del simulador',
    feed_com:      'Comentario',

    cred_badge:    'Proyecto Final',
    cred_title:    'Créditos del Proyecto',
    cred_mat:      'Materia',
    cred_pro:      'Proyecto',
    cred_tec:      'Tecnologías',
    cred_fin:      'Propósito',
    cred_fin_val:  'Herramienta educativa · Sin fines políticos',
    cred_nota:     '⚠️ Esta aplicación tiene fines exclusivamente educativos.',

    footer_copy: 'Proyecto Final Programación Web I',

    toast_calc_ok:     '✅ Cálculo completado',
    toast_limpiar:     '🧹 Formulario limpiado',
    toast_error:       '⚠️ Completa todos los campos correctamente',
    toast_caso:        '📥 Caso de estudio cargado',
    toast_hist_clear:  '🗑 Historial limpiado',
    toast_hist_export: '📥 Historial exportado',
    toast_feedback:    '🙏 ¡Gracias por tu feedback!',
    toast_feed_error:  '⚠️ Por favor califica el simulador (estrellas)',
    toast_tema_dark:   '🌙 Modo oscuro activado',
    toast_tema_light:  '☀️ Modo claro activado',

    star_labels: ['Muy malo', 'Malo', 'Regular', 'Bueno', '¡Excelente!'],
  },

  en: {
    nav_inicio:   'Home',
    nav_contexto: 'Context',
    nav_sims:     'Simulators',
    nav_casos:    'Case Studies',
    nav_hist:     'History',
    nav_stats:    'Statistics',
    nav_conc:     'Conclusions',
    nav_feed:     'Feedback',
    nav_imp:      'Impacto Total',
    nav_comp:     'Comparador',

    hero_badge:  'Final Project · Web Programming I',
    hero_title1: 'Supply &',
    hero_title2: 'Family Economy',
    hero_title3: 'Simulator',
    hero_desc:   'Interactive educational tool that calculates how fuel shortages, price increases, blockades and collective panic affect Bolivian families.',

    stat1: '6 simulators',
    stat2: 'Math models',
    stat3: 'Live charts',
    stat4: 'Responsive design',

    btn_explorar: 'Explore simulators ↓',
    btn_casos:    'View case studies',
    btn_calc:     'Calculate',
    btn_limpiar:  'Clear',
    btn_export:   '🖨 Export',
    btn_add_prod: '+ Add product',
    btn_add_item: '+ Add item',
    btn_enviar:   'Send feedback',
    btn_clear_hist: '🗑 Clear history',
    btn_exp_hist:   '📥 Export history',

    ctx_label: 'Context',
    ctx_title: 'Why this simulator?',

    sim_label: 'Tools',
    sim_title: 'Choose a simulator',
    sim_desc:  'Select the scenario, enter the data and get results with interactive charts.',

    tab1: 'Fuel',
    tab2: 'Prices',
    tab3: 'Transport',
    tab4: 'Budget',
    tab5: 'Shortage',
    tab6: 'Purchasing Power',

    casos_label: 'Verification',
    casos_title: 'Case studies to test',
    casos_desc:  'Click any case to automatically load the data and run the calculation.',
    caso_cta:    'Load in simulator →',

    hist_label: 'Log',
    hist_title: 'Calculation history',
    hist_desc:  'The last 10 calculations are saved automatically.',
    hist_empty: 'No calculations yet. Use any simulator for them to appear here.',

    stats_label: 'Metrics',
    stats_title: 'Usage statistics',
    stats_desc:  'Cumulative summary of all calculations performed.',

    stat_lbl1: 'Simulations run',
    stat_lbl2: 'Fuel calculations',
    stat_lbl3: 'Highest loss calculated',
    stat_lbl4: 'Most used simulator',
    stat_lbl5: 'Critical results',
    stat_lbl6: 'Normal results',

    form_label: 'Mathematics',
    form_title: 'Mathematical models used',

    conc_label: 'Reflection',
    conc_title: 'Conclusions',

    feed_label:    'Opinion',
    feed_title:    'What did you think of the simulator?',
    feed_desc:     'Your opinion helps us improve.',
    feed_nom:      'Name (optional)',
    feed_sim_lbl:  'Simulator you used most',
    feed_opt0:     'Select one...',
    feed_rating:   'Simulator rating',
    feed_com:      'Comment',

    cred_badge:    'Final Project',
    cred_title:    'Project Credits',
    cred_mat:      'Subject',
    cred_pro:      'Project',
    cred_tec:      'Technologies',
    cred_fin:      'Purpose',
    cred_fin_val:  'Educational tool · No political agenda',
    cred_nota:     '⚠️ This application is for educational purposes only.',

    footer_copy: 'Final Project Web Programming I',

    toast_calc_ok:     '✅ Calculation complete',
    toast_limpiar:     '🧹 Form cleared',
    toast_error:       '⚠️ Please fill all fields correctly',
    toast_caso:        '📥 Case study loaded',
    toast_hist_clear:  '🗑 History cleared',
    toast_hist_export: '📥 History exported',
    toast_feedback:    '🙏 Thank you for your feedback!',
    toast_feed_error:  '⚠️ Please rate the simulator (stars)',
    toast_tema_dark:   '🌙 Dark mode on',
    toast_tema_light:  '☀️ Light mode on',

    star_labels: ['Very bad', 'Bad', 'Average', 'Good', 'Excellent!'],
  }
};

// Idioma activo (guardado en localStorage)
let idiomaActual = localStorage.getItem('idioma') || 'es';

/**
 * Aplica el idioma activo a todos los elementos con data-i18n.
 */
function aplicarIdioma() {
  const t = traducciones[idiomaActual];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const clave = el.getAttribute('data-i18n');
    if (t[clave]) el.textContent = t[clave];
  });
  document.getElementById('langLabel').textContent = idiomaActual.toUpperCase();
  document.documentElement.lang = idiomaActual;
}

/**
 * Alterna entre español e inglés.
 */
function toggleIdioma() {
  idiomaActual = idiomaActual === 'es' ? 'en' : 'es';
  localStorage.setItem('idioma', idiomaActual);
  aplicarIdioma();
  mostrarToast(idiomaActual === 'es' ? '🇧🇴 Español activado' : '🇬🇧 English activated');
}

/** Atajo para obtener texto traducido */
function t(clave) {
  return (traducciones[idiomaActual] && traducciones[idiomaActual][clave])
    ? traducciones[idiomaActual][clave]
    : clave;
}

// ============================================================
// MODO OSCURO / CLARO
// ============================================================

/** Aplica el tema guardado al cargar la página. */
function aplicarTema() {
  const tema = localStorage.getItem('tema') || 'dark';
  document.documentElement.setAttribute('data-theme', tema);
  document.getElementById('themeIcon').textContent = tema === 'dark' ? '☀️' : '🌙';
}

/** Alterna entre modo oscuro y claro. */
function toggleTema() {
  const actual = document.documentElement.getAttribute('data-theme');
  const nuevo  = actual === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', nuevo);
  localStorage.setItem('tema', nuevo);
  document.getElementById('themeIcon').textContent = nuevo === 'dark' ? '☀️' : '🌙';
  mostrarToast(nuevo === 'dark' ? t('toast_tema_dark') : t('toast_tema_light'));
  // Actualizar colores de gráficos existentes
  actualizarColoresGraficos();
}

// ============================================================
// UTILIDADES GENERALES
// ============================================================

/** Muestra una notificación tipo toast centrada en la pantalla. */
function mostrarToast(mensaje, duracion = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = mensaje;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duracion);
}

/** Formatea número como moneda boliviana. */
function bs(n) {
  return Number(n).toFixed(2) + ' Bs';
}

/** Formatea número con separadores de miles. */
function num(n) {
  return Number(n).toLocaleString('es-BO', { maximumFractionDigits: 2 });
}

/** Valida que un valor sea número >= 0. */
function esValido(val) {
  const n = parseFloat(val);
  return !isNaN(n) && n >= 0 && String(val).trim() !== '';
}

/** Marca un campo como inválido visualmente. */
function marcarError(el) {
  el.classList.add('error-field');
  el.addEventListener('input', () => el.classList.remove('error-field'), { once: true });
}

/**
 * Anima un número desde 0 hasta el valor objetivo.
 * @param {HTMLElement} el - Elemento donde mostrar el número.
 * @param {number} destino - Valor final.
 * @param {string} sufijo - Texto adicional (ej: " Bs", " días").
 * @param {number} duracion - Milisegundos de la animación.
 */
function animarContador(el, destino, sufijo = '', duracion = 700) {
  const inicio   = 0;
  const paso     = duracion / 60;
  const incremento = destino / (duracion / paso);
  let actual = inicio;

  const interval = setInterval(() => {
    actual += incremento;
    if (actual >= destino) {
      actual = destino;
      clearInterval(interval);
    }
    el.textContent = num(Math.round(actual)) + sufijo;
  }, paso);
}

/** Devuelve la fecha y hora actual formateada. */
function fechaHora() {
  return new Date().toLocaleString('es-BO', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

/** Colores según el tema activo para Chart.js. */
function coloresGrafico() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    grid:   isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
    text:   isDark ? '#7c8699' : '#6b7280',
    accent: '#f5a623',
    blue:   '#3b82f6',
    green:  '#10b981',
    red:    '#ef4444',
  };
}

// Registro de gráficos activos para actualización de tema
const graficosActivos = {};

/** Destruye un gráfico previo si existe. */
function destruirGrafico(id) {
  if (graficosActivos[id]) {
    graficosActivos[id].destroy();
    delete graficosActivos[id];
  }
}

/** Actualiza colores de todos los gráficos al cambiar tema. */
function actualizarColoresGraficos() {
  const c = coloresGrafico();
  Object.values(graficosActivos).forEach(chart => {
    if (chart.options.scales) {
      Object.values(chart.options.scales).forEach(axis => {
        if (axis.grid)  axis.grid.color = c.grid;
        if (axis.ticks) axis.ticks.color = c.text;
      });
      if (chart.options.plugins?.legend?.labels)
        chart.options.plugins.legend.labels.color = c.text;
    }
    chart.update();
  });
}

/** Configuración base para todos los gráficos Chart.js. */
function configBaseGrafico() {
  const c = coloresGrafico();
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: c.text, font: { family: 'DM Sans', size: 12 } } },
      tooltip: {
        backgroundColor: '#181d2a',
        titleColor: '#eef0f7',
        bodyColor: '#7c8699',
        borderColor: '#252d3e',
        borderWidth: 1,
      }
    },
    scales: {
      x: { grid: { color: c.grid }, ticks: { color: c.text, font: { family: 'DM Sans' } } },
      y: { grid: { color: c.grid }, ticks: { color: c.text, font: { family: 'DM Sans' } } }
    }
  };
}

// ============================================================
// ESTADÍSTICAS GLOBALES
// ============================================================

/**
 * Estructura de estadísticas guardada en localStorage.
 * Se actualiza con cada cálculo realizado.
 */
let stats = JSON.parse(localStorage.getItem('stats_simulador') || JSON.stringify({
  total: 0,
  porSimulador: { carburante: 0, precios: 0, transporte: 0, presupuesto: 0, escasez: 0, poder: 0 },
  criticos: 0,
  normales: 0,
  mayorPerdida: 0,
}));

/** Guarda las estadísticas actualizadas en localStorage. */
function guardarStats() {
  localStorage.setItem('stats_simulador', JSON.stringify(stats));
}

/** Actualiza el panel de estadísticas en el DOM. */
function renderStats() {
  document.getElementById('stat-total').textContent  = stats.total;
  document.getElementById('stat-carb').textContent   = stats.porSimulador.carburante;
  document.getElementById('stat-perd').textContent   = bs(stats.mayorPerdida);
  document.getElementById('stat-criticos').textContent = stats.criticos;
  document.getElementById('stat-normales').textContent = stats.normales;

  // Simulador más usado
  const fav = Object.entries(stats.porSimulador).sort((a, b) => b[1] - a[1])[0];
  const iconos = { carburante:'⛽', precios:'🛒', transporte:'🚗', presupuesto:'💰', escasez:'😨', poder:'📉' };
  document.getElementById('stat-fav').textContent = fav[1] > 0
    ? `${iconos[fav[0]]} ${fav[0].charAt(0).toUpperCase() + fav[0].slice(1)}`
    : '—';
}

/**
 * Registra un nuevo cálculo en las estadísticas.
 * @param {string} simulador - Nombre del simulador usado.
 * @param {'critico'|'normal'|'medio'} nivel - Nivel del resultado.
 * @param {number} perdida - Pérdida o diferencia calculada en Bs (opcional).
 */
function registrarCalculo(simulador, nivel, perdida = 0) {
  stats.total++;
  stats.porSimulador[simulador]++;
  if (nivel === 'critico') stats.criticos++;
  else stats.normales++;
  if (perdida > stats.mayorPerdida) stats.mayorPerdida = perdida;
  guardarStats();
  renderStats();
}

// ============================================================
// HISTORIAL DE CÁLCULOS (localStorage)
// ============================================================

/** Lee el historial del localStorage (máximo 10 entradas). */
function leerHistorial() {
  return JSON.parse(localStorage.getItem('historial_simulador') || '[]');
}

/**
 * Agrega una entrada al historial.
 * @param {string} tipo - Nombre del simulador.
 * @param {string} icono - Emoji representativo.
 * @param {string} resumen - Texto breve del resultado.
 * @param {'critico'|'normal'|'medio'} nivel - Nivel del resultado.
 */
function agregarHistorial(tipo, icono, resumen, nivel) {
  const hist = leerHistorial();
  hist.unshift({ tipo, icono, resumen, nivel, fecha: fechaHora() });
  if (hist.length > 10) hist.pop(); // Máximo 10 entradas
  localStorage.setItem('historial_simulador', JSON.stringify(hist));
  renderHistorial();
}

/** Renderiza el historial en el DOM. */
function renderHistorial() {
  const hist  = leerHistorial();
  const cont  = document.getElementById('historial-container');

  if (hist.length === 0) {
    cont.innerHTML = `
      <div class="hist-vacio">
        <span>📋</span>
        <p>${t('hist_empty')}</p>
      </div>`;
    return;
  }

  cont.innerHTML = hist.map(item => `
    <div class="hist-item">
      <div class="hist-icon">${item.icono}</div>
      <div class="hist-info">
        <div class="hist-tipo">${item.tipo}</div>
        <div class="hist-resumen">${item.resumen}</div>
        <div class="hist-fecha">${item.fecha}</div>
      </div>
      <div class="hist-badge ${item.nivel}">${item.nivel === 'critico' ? '🔴 Crítico' : item.nivel === 'medio' ? '🟡 Medio' : '🟢 Normal'}</div>
    </div>`).join('');
}

/** Limpia todo el historial. */
function limpiarHistorial() {
  localStorage.removeItem('historial_simulador');
  renderHistorial();
  mostrarToast(t('toast_hist_clear'));
}

/** Exporta el historial como archivo .txt descargable. */
function exportarHistorial() {
  const hist = leerHistorial();
  if (hist.length === 0) { mostrarToast('⚠️ El historial está vacío'); return; }

  let contenido = 'HISTORIAL DE CÁLCULOS — SimuCrisis Bolivia\n';
  contenido += '='.repeat(50) + '\n\n';
  hist.forEach((item, i) => {
    contenido += `[${i + 1}] ${item.icono} ${item.tipo}\n`;
    contenido += `    Resultado: ${item.resumen}\n`;
    contenido += `    Nivel: ${item.nivel.toUpperCase()}\n`;
    contenido += `    Fecha: ${item.fecha}\n\n`;
  });

  const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'historial-simucris.txt';
  a.click();
  URL.revokeObjectURL(url);
  mostrarToast(t('toast_hist_export'));
}

// ============================================================
// TABS — NAVEGACIÓN DE SIMULADORES
// ============================================================
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
    document.querySelectorAll('.sim-panel').forEach(p => p.classList.remove('active'));

    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    const panel = document.getElementById('tab-' + tab.dataset.tab);
    if (panel) panel.classList.add('active');
  });
});

// ============================================================
// MENÚ HAMBURGER
// ============================================================
const navToggle = document.getElementById('navToggle');
const mainNav   = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
  const abierto = mainNav.classList.toggle('open');
  navToggle.classList.toggle('open', abierto);
  navToggle.setAttribute('aria-expanded', abierto);
});

mainNav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.classList.remove('open');
  });
});

// ============================================================
// BOTÓN VOLVER ARRIBA
// ============================================================
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 400);
});

backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================================
// EXPORTAR / IMPRIMIR RESULTADO
// ============================================================
/**
 * Abre el diálogo de impresión del navegador.
 * Los estilos @media print ocultan todo excepto el resultado.
 * @param {string} idResultado - ID del área de resultado a imprimir.
 * @param {string} titulo - Nombre del simulador para el título de la ventana.
 */
function exportarResultado(idResultado, titulo) {
  const contenido = document.getElementById(idResultado);
  if (!contenido || !contenido.innerHTML.trim()) {
    mostrarToast('⚠️ Primero realiza un cálculo para exportar');
    return;
  }

  const ventana = window.open('', '_blank', 'width=800,height=600');
  ventana.document.write(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>SimuCrisis Bolivia — ${titulo}</title>
      <style>
        body { font-family: 'DM Sans', Arial, sans-serif; padding: 2rem; color: #111; background: white; }
        h1   { font-size: 1.3rem; margin-bottom: 0.5rem; }
        p    { font-size: 0.85rem; color: #555; margin-bottom: 1.5rem; }
        table{ width:100%; border-collapse:collapse; font-size:0.9rem; }
        th   { background:#f3f4f6; padding:0.5rem 0.8rem; text-align:left; border:1px solid #e5e7eb; }
        td   { padding:0.5rem 0.8rem; border:1px solid #e5e7eb; }
        .metrica { display:inline-block; background:#f9fafb; border:1px solid #e5e7eb; border-radius:8px; padding:0.75rem 1rem; margin:0.25rem; }
        .mv  { font-size:1.4rem; font-weight:800; }
        .lbl { font-size:0.72rem; color:#666; text-transform:uppercase; }
        .alerta { padding:0.75rem 1rem; border-radius:8px; margin:1rem 0; font-size:0.9rem; border:1px solid #fcd34d; background:#fffbeb; }
        footer { margin-top:2rem; font-size:0.75rem; color:#999; border-top:1px solid #e5e7eb; padding-top:0.75rem; }
      </style>
    </head>
    <body>
      <h1>⚡ SimuCrisis Bolivia — Resultado: ${titulo}</h1>
      <p>Programación Web I — ${fechaHora()}</p>
      ${contenido.innerHTML}
      <footer>Generado por SimuCrisis Bolivia · Proyecto Final Programación Web I</footer>
    </body>
    </html>`);
  ventana.document.close();
  ventana.focus();
  setTimeout(() => ventana.print(), 600);
}

// ============================================================
// LIMPIAR SIMULADOR
// ============================================================
/**
 * Limpia los inputs y el área de resultado de un simulador.
 * @param {string} sim - Nombre del simulador ('carburante', 'transporte', etc.)
 */
function limpiarSim(sim) {
  const panel = document.getElementById('tab-' + sim);
  if (!panel) return;

  panel.querySelectorAll('input, select, textarea').forEach(el => {
    el.value = '';
    el.classList.remove('error-field');
  });

  const res = document.getElementById('resultado-' + sim);
  if (res) res.innerHTML = '';

  destruirGrafico('chart-' + sim);
  mostrarToast(t('toast_limpiar'));
}

// ============================================================
// ESCENARIO A — SIMULADOR DE CARBURANTE
// ============================================================
/**
 * Calcula la evolución diaria de la reserva de carburante.
 * Fórmula: R_n = R_{n-1} + Reabastecimiento - Consumo
 */
function calcularCarburante() {
  const elIni  = document.getElementById('c_inicial');
  const elCon  = document.getElementById('c_consumo');
  const elRea  = document.getElementById('c_reabastece');
  const elCri  = document.getElementById('c_critico');

  const inicial    = parseFloat(elIni.value);
  const consumo    = parseFloat(elCon.value);
  const reabastece = parseFloat(elRea.value);
  const critico    = parseFloat(elCri.value);

  // Validar todos los campos
  let error = false;
  [elIni, elCon, elRea, elCri].forEach(el => {
    if (!esValido(el.value)) { marcarError(el); error = true; }
  });
  if (error) { mostrarToast(t('toast_error')); return; }

  // Caso especial: el stock nunca baja
  if (consumo <= reabastece) {
    document.getElementById('resultado-carburante').innerHTML = `
      <div class="res-card">
        <div class="alerta alerta-normal">✅ El reabastecimiento es mayor o igual al consumo. La reserva nunca llegará al nivel crítico.</div>
      </div>`;
    return;
  }

  // Simulación día a día (máx 90 días)
  const consumoNeto = consumo - reabastece;
  let reserva = inicial;
  let diasCritico = 0;
  const labDias = [], datReserva = [], datCritico = [];
  const MAX = 90;

  for (let dia = 1; dia <= MAX; dia++) {
    reserva -= consumoNeto;
    const reservaReal = Math.max(0, reserva);
    labDias.push('D' + dia);
    datReserva.push(parseFloat(reservaReal.toFixed(0)));
    datCritico.push(critico);
    if (reservaReal <= critico && diasCritico === 0) diasCritico = dia;
    if (reservaReal <= 0) break;
  }

  if (diasCritico === 0) diasCritico = labDias.length;

  const nivel   = diasCritico <= 3 ? 'critico' : diasCritico <= 7 ? 'medio' : 'normal';
  const aClase  = nivel === 'critico' ? 'alerta-critica' : nivel === 'medio' ? 'alerta-advertencia' : 'alerta-normal';
  const aIcono  = nivel === 'critico' ? '🚨' : nivel === 'medio' ? '⚠️' : 'ℹ️';
  const pct     = Math.min(100, ((inicial - consumoNeto * diasCritico) / inicial * 100)).toFixed(1);
  const clBar   = pct > 50 ? 'barra-verde' : pct > 20 ? 'barra-naranja' : 'barra-roja';

  const filasDias = datReserva.slice(0, 12).map((r, i) => {
    const est = r <= 0 ? '🔴 Agotada' : r <= critico ? '⚠️ Crítica' : '✅ Normal';
    return `<tr><td>Día ${i + 1}</td><td>${num(r)} L</td><td>${est}</td></tr>`;
  }).join('');

  document.getElementById('resultado-carburante').innerHTML = `
    <div class="res-card">
      <p class="res-titulo">📊 Resultados — Abastecimiento de Carburante</p>
      <div class="metricas-grid">
        <div class="metrica">
          <div class="metrica-label">Días al nivel crítico</div>
          <div class="metrica-valor ${nivel === 'critico' ? 'mv-rojo' : 'mv-naranja'}" id="mc-dias">—</div>
        </div>
        <div class="metrica">
          <div class="metrica-label">Consumo neto/día</div>
          <div class="metrica-valor mv-azul">${num(consumoNeto)} L</div>
        </div>
        <div class="metrica">
          <div class="metrica-label">Reserva inicial</div>
          <div class="metrica-valor">${num(inicial)} L</div>
        </div>
        <div class="metrica">
          <div class="metrica-label">Nivel crítico</div>
          <div class="metrica-valor mv-rojo">${num(critico)} L</div>
        </div>
      </div>
      <div class="metrica-label" style="margin-bottom:.35rem">Reserva restante al llegar al nivel crítico: ${Math.max(0,pct)}%</div>
      <div class="barra-wrap"><div class="barra-fill ${clBar}" style="width:${Math.max(0,pct)}%"></div></div>
      <div class="alerta ${aClase}" style="margin-top:1.1rem">
        ${aIcono} La reserva llegará al nivel crítico en <strong>${diasCritico} días</strong>.
        Consumo neto: <strong>${num(consumoNeto)} L/día</strong>.
      </div>
      <table class="res-tabla" style="margin-top:1rem">
        <thead><tr><th>Día</th><th>Reserva</th><th>Estado</th></tr></thead>
        <tbody>${filasDias}</tbody>
      </table>
      ${datReserva.length > 12 ? `<p style="font-size:.78rem;color:var(--txt-3);margin-top:.4rem">+ ${datReserva.length - 12} días más calculados</p>` : ''}
      <div class="chart-container" style="height:220px;margin-top:1.25rem">
        <div class="chart-title">Evolución de la reserva por día (litros)</div>
        <canvas id="chartCarburante"></canvas>
      </div>
    </div>`;

  // Animar contador
  animarContador(document.getElementById('mc-dias'), diasCritico, ' días');

  // Gráfico Chart.js
  destruirGrafico('chart-carburante');
  const c = coloresGrafico();
  graficosActivos['chart-carburante'] = new Chart(
    document.getElementById('chartCarburante'), {
      type: 'line',
      data: {
        labels: labDias,
        datasets: [
          {
            label: 'Reserva (L)',
            data: datReserva,
            borderColor: c.accent,
            backgroundColor: 'rgba(245,166,35,0.12)',
            fill: true,
            tension: 0.35,
            pointRadius: 2,
          },
          {
            label: 'Nivel crítico',
            data: datCritico,
            borderColor: c.red,
            borderDash: [5, 5],
            backgroundColor: 'transparent',
            pointRadius: 0,
          }
        ]
      },
      options: configBaseGrafico()
    }
  );

  // Registrar en historial y estadísticas
  agregarHistorial('Carburante', '⛽', `Nivel crítico en ${diasCritico} días (consumo neto: ${num(consumoNeto)} L/día)`, nivel);
  registrarCalculo('carburante', nivel, consumoNeto * diasCritico);
  mostrarToast(t('toast_calc_ok'));
}

// ============================================================
// ESCENARIO B — SIMULADOR DE PRECIOS
// ============================================================

/** Agrega una fila de producto al simulador de precios. */
function agregarProducto() {
  const lista = document.getElementById('productos-lista');
  const div   = document.createElement('div');
  div.className = 'producto-row';
  div.innerHTML = `
    <div class="form-grid four-col">
      <div class="form-group"><label>Producto</label><input type="text" class="p-nombre" placeholder="Ej: Harina"/></div>
      <div class="form-group"><label>P. anterior (Bs)</label><input type="number" class="p-anterior" placeholder="0.00" min="0" step="0.01"/></div>
      <div class="form-group"><label>P. actual (Bs)</label><input type="number" class="p-actual" placeholder="0.00" min="0" step="0.01"/></div>
      <div class="form-group"><label>Cantidad mensual</label><input type="number" class="p-cantidad" placeholder="0" min="0"/></div>
    </div>
    <button class="btn btn-ghost btn-sm" style="margin-top:.5rem" onclick="this.closest('.producto-row').remove()">✕ Eliminar</button>`;
  lista.appendChild(div);
}

/**
 * Calcula el impacto del aumento de precios.
 * Fórmula: Gasto = Precio × Cantidad | % = ((Pact - Pant) / Pant) × 100
 */
function calcularPrecios() {
  const filas = document.querySelectorAll('.producto-row');
  const datos = [];
  let error   = false;

  filas.forEach(fila => {
    const nombre   = fila.querySelector('.p-nombre').value.trim();
    const anterior = parseFloat(fila.querySelector('.p-anterior').value);
    const actual   = parseFloat(fila.querySelector('.p-actual').value);
    const cantidad = parseFloat(fila.querySelector('.p-cantidad').value);

    ['.p-anterior', '.p-actual', '.p-cantidad'].forEach(sel => {
      if (!esValido(fila.querySelector(sel).value)) { marcarError(fila.querySelector(sel)); error = true; }
    });
    if (!nombre || error) return;

    datos.push({
      nombre, anterior, actual, cantidad,
      gastoAnt: anterior * cantidad,
      gastoAct: actual * cantidad,
      pct: (((actual - anterior) / anterior) * 100).toFixed(1)
    });
  });

  if (error || datos.length === 0) { mostrarToast(t('toast_error')); return; }

  let totAnt = 0, totAct = 0;
  const filasTbl = datos.map(p => {
    totAnt += p.gastoAnt;
    totAct += p.gastoAct;
    return `<tr>
      <td>${p.nombre}</td>
      <td>${bs(p.anterior)}</td><td>${bs(p.actual)}</td>
      <td class="tag-sube">+${p.pct}%</td>
      <td>${p.cantidad}</td>
      <td>${bs(p.gastoAnt)}</td><td>${bs(p.gastoAct)}</td>
      <td class="tag-sube">+${bs(p.gastoAct - p.gastoAnt)}</td>
    </tr>`;
  }).join('');

  const diferencia = totAct - totAnt;
  const pctTotal   = ((diferencia / totAnt) * 100).toFixed(1);
  const nivel      = diferencia > 500 ? 'critico' : diferencia > 150 ? 'medio' : 'normal';

  document.getElementById('resultado-precios').innerHTML = `
    <div class="res-card">
      <p class="res-titulo">📊 Impacto del Aumento de Precios</p>
      <div class="metricas-grid">
        <div class="metrica"><div class="metrica-label">Gasto anterior</div><div class="metrica-valor mv-azul" id="mp-ant">—</div></div>
        <div class="metrica"><div class="metrica-label">Gasto actual</div><div class="metrica-valor mv-naranja" id="mp-act">—</div></div>
        <div class="metrica"><div class="metrica-label">Diferencia mensual</div><div class="metrica-valor mv-rojo" id="mp-dif">—</div></div>
        <div class="metrica"><div class="metrica-label">Aumento promedio</div><div class="metrica-valor mv-rojo">+${pctTotal}%</div></div>
      </div>
      <div class="alerta alerta-advertencia">
        ⚠️ La familia gasta <strong>${bs(diferencia)} más al mes</strong> (+${pctTotal}%) con el mismo nivel de consumo.
      </div>
      <table class="res-tabla" style="margin-top:1rem">
        <thead><tr><th>Producto</th><th>P. Ant.</th><th>P. Act.</th><th>Aumento</th><th>Cant.</th><th>Gasto Ant.</th><th>Gasto Act.</th><th>Diferencia</th></tr></thead>
        <tbody>${filasTbl}</tbody>
      </table>
      <div class="chart-container" style="height:220px;margin-top:1.25rem">
        <div class="chart-title">Gasto anterior vs actual por producto (Bs)</div>
        <canvas id="chartPrecios"></canvas>
      </div>
    </div>`;

  // Contadores animados
  animarContador(document.getElementById('mp-ant'), totAnt, ' Bs');
  animarContador(document.getElementById('mp-act'), totAct, ' Bs');
  animarContador(document.getElementById('mp-dif'), diferencia, ' Bs');

  // Gráfico de barras
  destruirGrafico('chart-precios');
  const c = coloresGrafico();
  graficosActivos['chart-precios'] = new Chart(
    document.getElementById('chartPrecios'), {
      type: 'bar',
      data: {
        labels: datos.map(p => p.nombre),
        datasets: [
          { label: 'Gasto anterior', data: datos.map(p => p.gastoAnt), backgroundColor: c.blue + 'aa' },
          { label: 'Gasto actual',   data: datos.map(p => p.gastoAct), backgroundColor: c.accent + 'cc' }
        ]
      },
      options: { ...configBaseGrafico(), barPercentage: 0.7 }
    }
  );

  agregarHistorial('Precios', '🛒', `Gasto sube de ${bs(totAnt)} a ${bs(totAct)} (+${bs(diferencia)}/mes)`, nivel);
  registrarCalculo('precios', nivel, diferencia);
  mostrarToast(t('toast_calc_ok'));
}

/** Reinicia el simulador de precios. */
function resetPrecios() {
  document.getElementById('productos-lista').innerHTML = `
    <div class="producto-row">
      <div class="form-grid four-col">
        <div class="form-group"><label>Producto</label><input type="text" class="p-nombre" placeholder="Arroz"/></div>
        <div class="form-group"><label>P. anterior (Bs)</label><input type="number" class="p-anterior" placeholder="8" min="0" step="0.01"/></div>
        <div class="form-group"><label>P. actual (Bs)</label><input type="number" class="p-actual" placeholder="11" min="0" step="0.01"/></div>
        <div class="form-group"><label>Cantidad mensual</label><input type="number" class="p-cantidad" placeholder="10" min="0"/></div>
      </div>
    </div>`;
  document.getElementById('resultado-precios').innerHTML = '';
  destruirGrafico('chart-precios');
  mostrarToast(t('toast_limpiar'));
}

// ============================================================
// ESCENARIO C — SIMULADOR DE TRANSPORTE
// ============================================================
/**
 * Calcula el costo extra de transporte por bloqueos/desvíos.
 * Fórmula: Costo extra = (D_desvío - D_normal) × Costo/km
 */
function calcularTransporte() {
  const elNor = document.getElementById('t_normal');
  const elDes = document.getElementById('t_desvio');
  const elCos = document.getElementById('t_costo_km');
  const elVia = document.getElementById('t_viajes');

  const dNormal  = parseFloat(elNor.value);
  const dDesvio  = parseFloat(elDes.value);
  const costoKm  = parseFloat(elCos.value);
  const viajes   = parseFloat(elVia.value);

  let error = false;
  [elNor, elDes, elCos, elVia].forEach(el => { if (!esValido(el.value)) { marcarError(el); error = true; } });
  if (error) { mostrarToast(t('toast_error')); return; }

  const costoNormal  = dNormal  * costoKm;
  const costoDesvio  = dDesvio  * costoKm;
  const extraViaje   = costoDesvio - costoNormal;
  const extraSemana  = extraViaje * viajes;
  const extraMes     = extraSemana * 4;
  const extraAnio    = extraMes * 12;
  const pctInc       = dNormal > 0 ? (((dDesvio - dNormal) / dNormal) * 100).toFixed(1) : 0;

  const nivel  = extraMes > 200 ? 'critico' : extraMes > 80 ? 'medio' : 'normal';
  const aClase = nivel === 'critico' ? 'alerta-critica' : nivel === 'medio' ? 'alerta-advertencia' : 'alerta-normal';

  document.getElementById('resultado-transporte').innerHTML = `
    <div class="res-card">
      <p class="res-titulo">📊 Impacto del Desvío en Transporte</p>
      <div class="metricas-grid">
        <div class="metrica"><div class="metrica-label">Costo viaje normal</div><div class="metrica-valor mv-azul" id="mt-nor">—</div></div>
        <div class="metrica"><div class="metrica-label">Costo con desvío</div><div class="metrica-valor mv-naranja" id="mt-des">—</div></div>
        <div class="metrica"><div class="metrica-label">Extra/semana</div><div class="metrica-valor mv-rojo" id="mt-sem">—</div></div>
        <div class="metrica"><div class="metrica-label">Extra/mes</div><div class="metrica-valor mv-rojo" id="mt-mes">—</div></div>
      </div>
      <div class="alerta ${aClase}">
        ${nivel === 'critico' ? '🚨' : '⚠️'} El desvío suma <strong>${(dDesvio - dNormal).toFixed(1)} km extra/viaje</strong> (+${pctInc}%).
        Costo adicional: <strong>${bs(extraMes)}/mes</strong> y <strong>${bs(extraAnio)}/año</strong>.
      </div>
      <table class="res-tabla" style="margin-top:1rem">
        <thead><tr><th>Ruta</th><th>Distancia</th><th>Costo/viaje</th><th>Costo/semana</th><th>Costo/mes</th></tr></thead>
        <tbody>
          <tr><td>Normal</td><td>${dNormal} km</td><td>${bs(costoNormal)}</td><td>${bs(costoNormal*viajes)}</td><td>${bs(costoNormal*viajes*4)}</td></tr>
          <tr><td>Con desvío</td><td>${dDesvio} km</td><td>${bs(costoDesvio)}</td><td>${bs(costoDesvio*viajes)}</td><td>${bs(costoDesvio*viajes*4)}</td></tr>
          <tr><td><strong>Diferencia</strong></td><td class="tag-sube">+${(dDesvio-dNormal).toFixed(1)} km</td><td class="tag-sube">+${bs(extraViaje)}</td><td class="tag-sube">+${bs(extraSemana)}</td><td class="tag-sube">+${bs(extraMes)}</td></tr>
        </tbody>
      </table>
      <div class="chart-container" style="height:200px;margin-top:1.25rem">
        <div class="chart-title">Comparación de costos (Bs)</div>
        <canvas id="chartTransporte"></canvas>
      </div>
    </div>`;

  animarContador(document.getElementById('mt-nor'), costoNormal, ' Bs');
  animarContador(document.getElementById('mt-des'), costoDesvio, ' Bs');
  animarContador(document.getElementById('mt-sem'), extraSemana, ' Bs');
  animarContador(document.getElementById('mt-mes'), extraMes, ' Bs');

  destruirGrafico('chart-transporte');
  const c = coloresGrafico();
  graficosActivos['chart-transporte'] = new Chart(
    document.getElementById('chartTransporte'), {
      type: 'bar',
      data: {
        labels: ['Por viaje', 'Por semana', 'Por mes', 'Por año'],
        datasets: [
          { label: 'Ruta normal', data: [costoNormal, costoNormal*viajes, costoNormal*viajes*4, costoNormal*viajes*48], backgroundColor: c.blue+'aa' },
          { label: 'Con desvío',  data: [costoDesvio, costoDesvio*viajes, costoDesvio*viajes*4, costoDesvio*viajes*48], backgroundColor: c.accent+'cc' }
        ]
      },
      options: { ...configBaseGrafico(), barPercentage: 0.65 }
    }
  );

  agregarHistorial('Transporte', '🚗', `Extra por desvío: ${bs(extraMes)}/mes (${bs(extraAnio)}/año)`, nivel);
  registrarCalculo('transporte', nivel, extraMes);
  mostrarToast(t('toast_calc_ok'));
}

// ============================================================
// ESCENARIO D — SIMULADOR DE PRESUPUESTO
// ============================================================

/** Agrega una fila de ítem de compra. */
function agregarItem() {
  const lista = document.getElementById('items-lista');
  const div   = document.createElement('div');
  div.className = 'item-row';
  div.innerHTML = `
    <div class="form-grid three-col">
      <div class="form-group"><label>Producto</label><input type="text" class="i-nombre" placeholder="Ej: Leche"/></div>
      <div class="form-group"><label>Precio (Bs)</label><input type="number" class="i-precio" placeholder="0.00" min="0" step="0.01"/></div>
      <div class="form-group"><label>Cantidad</label><input type="number" class="i-cantidad" placeholder="1" min="0"/></div>
    </div>
    <button class="btn btn-ghost btn-sm" style="margin-top:.5rem" onclick="this.closest('.item-row').remove()">✕ Eliminar</button>`;
  lista.appendChild(div);
}

/**
 * Calcula si el presupuesto alcanza para todos los ítems.
 * Fórmula: Saldo = Presupuesto - Σ(Precio × Cantidad)
 */
function calcularPresupuesto() {
  const elPres = document.getElementById('pres_total');
  const presupuesto = parseFloat(elPres.value);
  if (!esValido(elPres.value)) { marcarError(elPres); mostrarToast(t('toast_error')); return; }

  const filas = document.querySelectorAll('.item-row');
  const items = [];
  let error   = false;

  filas.forEach(fila => {
    const nombre   = fila.querySelector('.i-nombre').value.trim();
    const precio   = parseFloat(fila.querySelector('.i-precio').value);
    const cantidad = parseFloat(fila.querySelector('.i-cantidad').value);
    ['.i-precio', '.i-cantidad'].forEach(s => { if (!esValido(fila.querySelector(s).value)) { marcarError(fila.querySelector(s)); error = true; } });
    if (!nombre || error) return;
    items.push({ nombre, precio, cantidad, sub: precio * cantidad });
  });

  if (error || items.length === 0) { mostrarToast(t('toast_error')); return; }

  const total   = items.reduce((s, i) => s + i.sub, 0);
  const saldo   = presupuesto - total;
  const alcanza = saldo >= 0;
  const pctUso  = Math.min(100, (total / presupuesto) * 100);
  const clBar   = pctUso > 100 ? 'barra-roja' : pctUso > 80 ? 'barra-naranja' : 'barra-verde';

  let clasif, clasifCls;
  if      (pctUso <= 60)  { clasif = '🟢 Gasto bajo';           clasifCls = 'mv-verde'; }
  else if (pctUso <= 85)  { clasif = '🟡 Gasto moderado';       clasifCls = 'mv-naranja'; }
  else if (pctUso <= 100) { clasif = '🔴 Gasto alto';           clasifCls = 'mv-rojo'; }
  else                     { clasif = '🚨 Presupuesto excedido'; clasifCls = 'mv-rojo'; }

  const nivel = !alcanza ? 'critico' : pctUso > 80 ? 'medio' : 'normal';
  const filasTbl = items.map(i => `
    <tr><td>${i.nombre}</td><td>${bs(i.precio)}</td><td>${i.cantidad}</td><td>${bs(i.sub)}</td></tr>`).join('');

  document.getElementById('resultado-presupuesto').innerHTML = `
    <div class="res-card">
      <p class="res-titulo">📊 Análisis de Presupuesto Familiar</p>
      <div class="metricas-grid">
        <div class="metrica"><div class="metrica-label">Presupuesto</div><div class="metrica-valor mv-azul">${bs(presupuesto)}</div></div>
        <div class="metrica"><div class="metrica-label">Total compra</div><div class="metrica-valor mv-naranja" id="mp2-tot">—</div></div>
        <div class="metrica"><div class="metrica-label">${alcanza ? 'Saldo restante' : 'Monto faltante'}</div><div class="metrica-valor ${alcanza ? 'mv-verde' : 'mv-rojo'}" id="mp2-sal">—</div></div>
        <div class="metrica"><div class="metrica-label">Clasificación</div><div class="metrica-valor ${clasifCls}" style="font-size:1rem;line-height:1.3">${clasif}</div></div>
      </div>
      <div class="metrica-label" style="margin-bottom:.35rem">Porcentaje del presupuesto usado: ${Math.min(100,pctUso).toFixed(1)}%</div>
      <div class="barra-wrap"><div class="barra-fill ${clBar}" style="width:${Math.min(100,pctUso).toFixed(1)}%"></div></div>
      <div class="alerta ${alcanza ? 'alerta-normal' : 'alerta-critica'}" style="margin-top:1rem">
        ${alcanza
          ? `✅ El presupuesto <strong>alcanza</strong>. Queda un saldo de <strong>${bs(saldo)}</strong>.`
          : `🚨 El presupuesto <strong>NO alcanza</strong>. Faltan <strong>${bs(Math.abs(saldo))}</strong>.`}
      </div>
      <table class="res-tabla" style="margin-top:1rem">
        <thead><tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th></tr></thead>
        <tbody>
          ${filasTbl}
          <tr style="font-weight:700"><td colspan="3">TOTAL</td><td class="${alcanza?'tag-normal':'tag-sube'}">${bs(total)}</td></tr>
        </tbody>
      </table>
      <div class="chart-container" style="height:200px;margin-top:1.25rem">
        <div class="chart-title">Distribución del gasto por producto (Bs)</div>
        <canvas id="chartPresupuesto"></canvas>
      </div>
    </div>`;

  animarContador(document.getElementById('mp2-tot'), total, ' Bs');
  animarContador(document.getElementById('mp2-sal'), Math.abs(saldo), ' Bs');

  destruirGrafico('chart-presupuesto');
  const c = coloresGrafico();
  const paleta = [c.accent, c.blue, c.green, c.red, '#a78bfa', '#34d399', '#f87171', '#60a5fa'];
  graficosActivos['chart-presupuesto'] = new Chart(
    document.getElementById('chartPresupuesto'), {
      type: 'doughnut',
      data: {
        labels: items.map(i => i.nombre),
        datasets: [{ data: items.map(i => i.sub), backgroundColor: paleta.slice(0, items.length), borderWidth: 2, borderColor: 'transparent' }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right', labels: { color: c.text, font: { family: 'DM Sans', size: 11 }, boxWidth: 14 } },
          tooltip: { backgroundColor: '#181d2a', titleColor: '#eef0f7', bodyColor: '#7c8699' }
        }
      }
    }
  );

  agregarHistorial('Presupuesto', '💰', alcanza ? `Presupuesto alcanza. Saldo: ${bs(saldo)}` : `Presupuesto insuficiente. Faltan ${bs(Math.abs(saldo))}`, nivel);
  registrarCalculo('presupuesto', nivel, Math.abs(saldo));
  mostrarToast(t('toast_calc_ok'));
}

/** Reinicia el simulador de presupuesto. */
function resetPresupuesto() {
  document.getElementById('pres_total').value = '';
  document.getElementById('items-lista').innerHTML = `
    <div class="item-row">
      <div class="form-grid three-col">
        <div class="form-group"><label>Producto</label><input type="text" class="i-nombre" placeholder="Ej: Azúcar"/></div>
        <div class="form-group"><label>Precio (Bs)</label><input type="number" class="i-precio" placeholder="0.00" min="0" step="0.01"/></div>
        <div class="form-group"><label>Cantidad</label><input type="number" class="i-cantidad" placeholder="1" min="0"/></div>
      </div>
    </div>`;
  document.getElementById('resultado-presupuesto').innerHTML = '';
  destruirGrafico('chart-presupuesto');
  mostrarToast(t('toast_limpiar'));
}

// ============================================================
// ESCENARIO E — SIMULADOR DE ESCASEZ
// ============================================================
/**
 * Calcula el impacto de rumores de escasez en el stock.
 * Fórmula: Nueva demanda = Demanda × (1 + %/100)
 */
function calcularEscasez() {
  const elDem = document.getElementById('e_demanda');
  const elPor = document.getElementById('e_porcentaje');
  const elSto = document.getElementById('e_stock');
  const elPer = document.getElementById('e_personas');

  const demanda    = parseFloat(elDem.value);
  const porcentaje = parseFloat(elPor.value);
  const stock      = parseFloat(elSto.value);
  const personas   = parseFloat(elPer.value);

  let error = false;
  [elDem, elPor, elSto, elPer].forEach(el => { if (!esValido(el.value)) { marcarError(el); error = true; } });
  if (error) { mostrarToast(t('toast_error')); return; }

  const nuevaDemanda  = demanda * (1 + porcentaje / 100);
  const diferencia    = nuevaDemanda - demanda;
  const stockRestante = stock - nuevaDemanda;
  const alcanza       = stockRestante >= 0;
  const pctStock      = Math.min(150, (nuevaDemanda / stock) * 100).toFixed(1);
  const porPersona    = personas > 0 ? (stock / personas).toFixed(2) : '—';
  const nivel         = !alcanza ? 'critico' : pctStock > 80 ? 'medio' : 'normal';
  const aClase        = !alcanza ? 'alerta-critica' : 'alerta-advertencia';

  document.getElementById('resultado-escasez').innerHTML = `
    <div class="res-card">
      <p class="res-titulo">📊 Impacto del Rumor de Escasez</p>
      <div class="metricas-grid">
        <div class="metrica"><div class="metrica-label">Demanda normal</div><div class="metrica-valor mv-azul">${num(demanda)} u.</div></div>
        <div class="metrica"><div class="metrica-label">Nueva demanda (pánico)</div><div class="metrica-valor mv-naranja" id="me-dem">—</div></div>
        <div class="metrica"><div class="metrica-label">Stock restante</div><div class="metrica-valor ${alcanza ? 'mv-verde' : 'mv-rojo'}" id="me-sto">—</div></div>
        <div class="metrica"><div class="metrica-label">Unidades/familia</div><div class="metrica-valor">${porPersona}</div></div>
      </div>
      <div class="metrica-label" style="margin-bottom:.35rem">Stock comprometido: ${Math.min(100,parseFloat(pctStock)).toFixed(1)}%</div>
      <div class="barra-wrap"><div class="barra-fill ${parseFloat(pctStock)>100?'barra-roja':parseFloat(pctStock)>80?'barra-naranja':'barra-verde'}" style="width:${Math.min(100,parseFloat(pctStock))}%"></div></div>
      <div class="alerta ${aClase}" style="margin-top:1rem">
        ${!alcanza ? '🚨' : '⚠️'} Con +${porcentaje}% de demanda se necesitan <strong>${num(nuevaDemanda.toFixed(0))} u.</strong> pero solo hay <strong>${num(stock)} u.</strong>
        ${alcanza ? ` Sobran ${num(stockRestante.toFixed(0))} unidades.` : ` Déficit de <strong>${num(Math.abs(stockRestante).toFixed(0))} unidades</strong>.`}
      </div>
      <table class="res-tabla" style="margin-top:1rem">
        <thead><tr><th>Concepto</th><th>Valor</th></tr></thead>
        <tbody>
          <tr><td>Demanda normal</td><td>${num(demanda)} u.</td></tr>
          <tr><td>Incremento por rumor (+${porcentaje}%)</td><td class="tag-sube">+${num(diferencia.toFixed(0))} u.</td></tr>
          <tr><td>Nueva demanda total</td><td class="tag-sube">${num(nuevaDemanda.toFixed(0))} u.</td></tr>
          <tr><td>Stock disponible</td><td>${num(stock)} u.</td></tr>
          <tr><td>${alcanza ? 'Sobrante' : 'Déficit'}</td><td class="${alcanza?'tag-normal':'tag-sube'}">${alcanza?'+':'-'}${num(Math.abs(stockRestante).toFixed(0))} u.</td></tr>
        </tbody>
      </table>
      <div class="chart-container" style="height:200px;margin-top:1.25rem">
        <div class="chart-title">Demanda vs stock disponible</div>
        <canvas id="chartEscasez"></canvas>
      </div>
    </div>`;

  animarContador(document.getElementById('me-dem'), nuevaDemanda, ' u.');
  animarContador(document.getElementById('me-sto'), Math.abs(stockRestante), alcanza ? ' u.' : ' u. (déficit)');

  destruirGrafico('chart-escasez');
  const c = coloresGrafico();
  graficosActivos['chart-escasez'] = new Chart(
    document.getElementById('chartEscasez'), {
      type: 'bar',
      data: {
        labels: ['Demanda normal', 'Nueva demanda (pánico)', 'Stock disponible'],
        datasets: [{
          label: 'Unidades',
          data: [demanda, nuevaDemanda, stock],
          backgroundColor: [c.blue + 'bb', c.accent + 'bb', c.green + 'bb'],
          borderRadius: 6,
        }]
      },
      options: { ...configBaseGrafico(), plugins: { ...configBaseGrafico().plugins, legend: { display: false } } }
    }
  );

  agregarHistorial('Escasez', '😨', `Nueva demanda: ${num(nuevaDemanda.toFixed(0))} u. | Stock: ${num(stock)} u. | ${alcanza ? 'Alcanza' : 'DÉFICIT'}`, nivel);
  registrarCalculo('escasez', nivel, Math.abs(stockRestante));
  mostrarToast(t('toast_calc_ok'));
}

// ============================================================
// ESCENARIO F — SIMULADOR DE PODER ADQUISITIVO
// ============================================================
/**
 * Calcula la pérdida del poder adquisitivo familiar.
 * Fórmula: % pérdida = (ΔGasto / Ingreso) × 100
 */
function calcularPoderAdquisitivo() {
  const elIng = document.getElementById('pa_ingreso');
  const elGAn = document.getElementById('pa_gasto_ant');
  const elGAc = document.getElementById('pa_gasto_act');
  const elCan = document.getElementById('pa_canasta');

  const ingreso   = parseFloat(elIng.value);
  const gastoAnt  = parseFloat(elGAn.value);
  const gastoAct  = parseFloat(elGAc.value);
  const canasta   = parseFloat(elCan.value);

  let error = false;
  [elIng, elGAn, elGAc, elCan].forEach(el => { if (!esValido(el.value)) { marcarError(el); error = true; } });
  if (error) { mostrarToast(t('toast_error')); return; }

  const aumentoGasto    = gastoAct - gastoAnt;
  const saldoAntes      = ingreso - gastoAnt;
  const saldoAhora      = ingreso - gastoAct;
  const pctPerdida      = ((aumentoGasto / ingreso) * 100).toFixed(1);
  const pctGastoAct     = ((gastoAct / ingreso) * 100).toFixed(1);
  const pct             = parseFloat(pctPerdida);

  let nivel, nivelLabel, nivelCls;
  if      (pct < 10)  { nivel = 'normal';  nivelLabel = '🟢 Afectación Baja';    nivelCls = 'alerta-normal'; }
  else if (pct < 20)  { nivel = 'medio';   nivelLabel = '🟡 Afectación Moderada'; nivelCls = 'alerta-advertencia'; }
  else if (pct < 35)  { nivel = 'medio';   nivelLabel = '🟠 Afectación Alta';     nivelCls = 'alerta-advertencia'; }
  else                { nivel = 'critico'; nivelLabel = '🔴 Afectación Crítica';  nivelCls = 'alerta-critica'; }

  const pctBar = Math.min(100, parseFloat(pctGastoAct));
  const clBar  = pctBar > 90 ? 'barra-roja' : pctBar > 70 ? 'barra-naranja' : 'barra-verde';

  document.getElementById('resultado-poder').innerHTML = `
    <div class="res-card">
      <p class="res-titulo">📊 Pérdida del Poder Adquisitivo Familiar</p>
      <div class="metricas-grid">
        <div class="metrica"><div class="metrica-label">Ingreso mensual</div><div class="metrica-valor mv-azul">${bs(ingreso)}</div></div>
        <div class="metrica"><div class="metrica-label">Saldo anterior</div><div class="metrica-valor mv-verde">${bs(saldoAntes)}</div></div>
        <div class="metrica"><div class="metrica-label">Saldo actual</div><div class="metrica-valor ${saldoAhora < 0 ? 'mv-rojo' : 'mv-naranja'}" id="mpa-sal">—</div></div>
        <div class="metrica"><div class="metrica-label">% Pérdida poder adq.</div><div class="metrica-valor mv-rojo">-${pctPerdida}%</div></div>
      </div>
      <div class="metrica-label" style="margin-bottom:.35rem">% del ingreso destinado a gastos: ${pctGastoAct}%</div>
      <div class="barra-wrap"><div class="barra-fill ${clBar}" style="width:${pctBar}%"></div></div>
      <div class="alerta ${nivelCls}" style="margin-top:1rem">
        ${nivelLabel} — La familia destina ahora el <strong>${pctGastoAct}%</strong> de su ingreso a gastos básicos.
        El aumento de <strong>${bs(aumentoGasto)}/mes</strong> representa una pérdida del <strong>${pctPerdida}%</strong> del poder adquisitivo.
      </div>
      <table class="res-tabla" style="margin-top:1rem">
        <thead><tr><th>Concepto</th><th>Antes</th><th>Ahora</th><th>Diferencia</th></tr></thead>
        <tbody>
          <tr><td>Ingreso familiar</td><td>${bs(ingreso)}</td><td>${bs(ingreso)}</td><td>—</td></tr>
          <tr><td>Gasto básico</td><td>${bs(gastoAnt)}</td><td>${bs(gastoAct)}</td><td class="tag-sube">+${bs(aumentoGasto)}</td></tr>
          <tr><td>Saldo disponible</td><td class="tag-normal">${bs(saldoAntes)}</td><td class="${saldoAhora<0?'tag-sube':'tag-normal'}">${bs(saldoAhora)}</td><td class="tag-sube">${bs(saldoAhora-saldoAntes)}</td></tr>
        </tbody>
      </table>
      <div class="chart-container" style="height:200px;margin-top:1.25rem">
        <div class="chart-title">Distribución del ingreso antes vs ahora</div>
        <canvas id="chartPoder"></canvas>
      </div>
    </div>`;

  animarContador(document.getElementById('mpa-sal'), Math.abs(saldoAhora), ' Bs');

  destruirGrafico('chart-poder');
  const c = coloresGrafico();
  graficosActivos['chart-poder'] = new Chart(
    document.getElementById('chartPoder'), {
      type: 'bar',
      data: {
        labels: ['Gasto básico', 'Saldo libre'],
        datasets: [
          { label: 'Antes', data: [gastoAnt, saldoAntes], backgroundColor: c.blue+'aa' },
          { label: 'Ahora', data: [gastoAct, Math.max(0,saldoAhora)], backgroundColor: c.accent+'cc' }
        ]
      },
      options: { ...configBaseGrafico(), barPercentage: 0.65, scales: { ...configBaseGrafico().scales, x: { ...configBaseGrafico().scales.x, stacked: false } } }
    }
  );

  agregarHistorial('Poder adquisitivo', '📉', `Pérdida del ${pctPerdida}% del poder de compra (${bs(aumentoGasto)}/mes más de gasto)`, nivel);
  registrarCalculo('poder', nivel, aumentoGasto);
  mostrarToast(t('toast_calc_ok'));
}

// ============================================================
// CASOS DE ESTUDIO — CARGA AUTOMÁTICA
// ============================================================
/**
 * Carga datos predefinidos en el simulador y ejecuta el cálculo.
 * @param {string} caso - Nombre del simulador a cargar.
 */
function cargarCaso(caso) {
  // Activar tab correspondiente
  const tabEl = document.querySelector(`.tab[data-tab="${caso}"]`);
  if (tabEl) tabEl.click();

  setTimeout(() => {
    switch (caso) {

      case 'carburante':
        document.getElementById('c_inicial').value    = 10000;
        document.getElementById('c_consumo').value    = 1200;
        document.getElementById('c_reabastece').value = 300;
        document.getElementById('c_critico').value    = 2000;
        calcularCarburante();
        break;

      case 'precios':
        resetPrecios();
        setTimeout(() => {
          const f0 = document.querySelectorAll('.producto-row')[0];
          f0.querySelector('.p-nombre').value    = 'Arroz';
          f0.querySelector('.p-anterior').value  = 8;
          f0.querySelector('.p-actual').value    = 11;
          f0.querySelector('.p-cantidad').value  = 10;
          agregarProducto(); agregarProducto();
          setTimeout(() => {
            const fs = document.querySelectorAll('.producto-row');
            fs[1].querySelector('.p-nombre').value   = 'Papa';
            fs[1].querySelector('.p-anterior').value = 7;
            fs[1].querySelector('.p-actual').value   = 10;
            fs[1].querySelector('.p-cantidad').value = 8;
            fs[2].querySelector('.p-nombre').value   = 'Aceite';
            fs[2].querySelector('.p-anterior').value = 12;
            fs[2].querySelector('.p-actual').value   = 18;
            fs[2].querySelector('.p-cantidad').value = 4;
            calcularPrecios();
          }, 120);
        }, 100);
        break;

      case 'transporte':
        document.getElementById('t_normal').value   = 10;
        document.getElementById('t_desvio').value   = 16;
        document.getElementById('t_costo_km').value = 2;
        document.getElementById('t_viajes').value   = 5;
        calcularTransporte();
        break;

      case 'presupuesto':
        resetPresupuesto();
        setTimeout(() => {
          document.getElementById('pres_total').value = 500;
          const f0 = document.querySelectorAll('.item-row')[0];
          f0.querySelector('.i-nombre').value   = 'Arroz 10kg';
          f0.querySelector('.i-precio').value   = 110;
          f0.querySelector('.i-cantidad').value = 1;
          agregarItem(); agregarItem(); agregarItem();
          setTimeout(() => {
            const fs = document.querySelectorAll('.item-row');
            fs[1].querySelector('.i-nombre').value   = 'Papa 8kg';    fs[1].querySelector('.i-precio').value = 80;  fs[1].querySelector('.i-cantidad').value = 1;
            fs[2].querySelector('.i-nombre').value   = 'Aceite 4L';   fs[2].querySelector('.i-precio').value = 72;  fs[2].querySelector('.i-cantidad').value = 1;
            fs[3].querySelector('.i-nombre').value   = 'Otros básicos'; fs[3].querySelector('.i-precio').value = 318; fs[3].querySelector('.i-cantidad').value = 1;
            calcularPresupuesto();
          }, 120);
        }, 100);
        break;

      case 'escasez':
        document.getElementById('e_demanda').value    = 100;
        document.getElementById('e_porcentaje').value = 40;
        document.getElementById('e_stock').value      = 120;
        document.getElementById('e_personas').value   = 50;
        calcularEscasez();
        break;

      case 'poder':
        document.getElementById('pa_ingreso').value    = 3000;
        document.getElementById('pa_gasto_ant').value  = 1800;
        document.getElementById('pa_gasto_act').value  = 2400;
        document.getElementById('pa_canasta').value    = 1500;
        calcularPoderAdquisitivo();
        break;
    }

    document.getElementById('simuladores').scrollIntoView({ behavior: 'smooth' });
    mostrarToast(t('toast_caso'));
  }, 220);
}

// ============================================================
// FEEDBACK CON ESTRELLAS
// ============================================================
let calificacionSeleccionada = 0;
const feedbacks = JSON.parse(localStorage.getItem('feedbacks_simulador') || '[]');

/** Inicializa el sistema de estrellas. */
function initEstrellas() {
  const estrellas = document.querySelectorAll('.star');
  estrellas.forEach(star => {
    star.addEventListener('mouseenter', () => resaltarEstrellas(parseInt(star.dataset.val)));
    star.addEventListener('mouseleave', () => resaltarEstrellas(calificacionSeleccionada));
    star.addEventListener('click', () => {
      calificacionSeleccionada = parseInt(star.dataset.val);
      resaltarEstrellas(calificacionSeleccionada);
      const labels = t('star_labels');
      document.getElementById('starTexto').textContent = labels[calificacionSeleccionada - 1];
    });
    // Accesibilidad: teclado
    star.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') star.click(); });
  });
}

function resaltarEstrellas(n) {
  document.querySelectorAll('.star').forEach((s, i) => s.classList.toggle('active', i < n));
}

/** Envía el feedback y lo muestra en la lista. */
function enviarFeedback() {
  if (calificacionSeleccionada === 0) { mostrarToast(t('toast_feed_error')); return; }

  const nombre     = document.getElementById('feed_nombre').value.trim() || 'Anónimo';
  const sim        = document.getElementById('feed_sim').value || 'General';
  const comentario = document.getElementById('feed_comentario').value.trim();

  const entrada = { nombre, sim, comentario, calificacion: calificacionSeleccionada, fecha: fechaHora() };
  feedbacks.unshift(entrada);
  localStorage.setItem('feedbacks_simulador', JSON.stringify(feedbacks));

  renderFeedbacks();
  resetFeedback();
  mostrarToast(t('toast_feedback'));
}

/** Renderiza todos los feedbacks guardados. */
function renderFeedbacks() {
  const cont = document.getElementById('feedback-respuestas');
  if (feedbacks.length === 0) { cont.innerHTML = ''; return; }
  cont.innerHTML = `<h3 style="font-family:'Syne',sans-serif;font-size:1rem;font-weight:700;margin-bottom:1rem;margin-top:1rem">Opiniones recibidas</h3>` +
    feedbacks.map(f => `
      <div class="feed-resp-item">
        <div class="feed-resp-header">
          <span class="feed-resp-nombre">${f.nombre}</span>
          <span class="feed-resp-stars">${'★'.repeat(f.calificacion)}${'☆'.repeat(5 - f.calificacion)}</span>
        </div>
        <div class="feed-resp-sim">Simulador: ${f.sim}</div>
        ${f.comentario ? `<div class="feed-resp-com">${f.comentario}</div>` : ''}
        <div style="font-size:.72rem;color:var(--txt-3);margin-top:.3rem">${f.fecha}</div>
      </div>`).join('');
}

/** Limpia el formulario de feedback. */
function resetFeedback() {
  document.getElementById('feed_nombre').value = '';
  document.getElementById('feed_sim').value    = '';
  document.getElementById('feed_comentario').value = '';
  calificacionSeleccionada = 0;
  resaltarEstrellas(0);
  document.getElementById('starTexto').textContent = '';
  document.getElementById('charCount').textContent = '0 / 500';
}

// Contador de caracteres en el textarea
document.getElementById('feed_comentario').addEventListener('input', function () {
  document.getElementById('charCount').textContent = `${this.value.length} / 500`;
});

// ============================================================
// INICIALIZACIÓN AL CARGAR LA PÁGINA
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Tema y idioma guardados
  aplicarTema();
  aplicarIdioma();

  // Año en footer
  document.getElementById('footer-year').textContent = new Date().getFullYear();

  // Controles de header
  document.getElementById('themeToggle').addEventListener('click', toggleTema);
  document.getElementById('langToggle').addEventListener('click', toggleIdioma);

  // Historial y estadísticas
  renderHistorial();
  renderStats();

  // Feedback
  initEstrellas();
  renderFeedbacks();

  // Accesibilidad: casos de estudio con teclado
  document.querySelectorAll('.caso-card').forEach(card => {
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') card.click(); });
  });

  // Header shrink al hacer scroll
  window.addEventListener('scroll', () => {
    document.getElementById('siteHeader').classList.toggle('shrunk', window.scrollY > 60);
  });
});

// ============================================================
// MEJORAS v3.0 — TODO LO QUE FALTABA
// ============================================================

// ============================================================
// 1. LOADER DE PANTALLA
// ============================================================
/**
 * Muestra el loader al cargar la página y lo oculta después de 1.3s.
 * El loader da sensación de aplicación profesional.
 */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('fade-out');
    setTimeout(() => loader.remove(), 550);
  }, 1300);
}

// ============================================================
// 2. BARRA DE PROGRESO DE SCROLL
// ============================================================
/**
 * Actualiza la barra de progreso horizontal según el scroll.
 * Muestra al usuario qué tan abajo está en la página.
 */
function initScrollBar() {
  const bar = document.getElementById('scroll-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.body.scrollHeight - window.innerHeight;
    const pct   = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = pct.toFixed(1) + '%';
  }, { passive: true });
}

// ============================================================
// 3. EFECTO TYPEWRITER EN EL HERO
// ============================================================
/**
 * Anima el texto del héroe escribiendo y borrando palabras clave.
 * Usa un array de palabras cíclico sin librerías externas.
 */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const palabrasES = ['carburante', 'precios', 'transporte', 'escasez', 'economía', 'presupuesto'];
  const palabrasEN = ['fuel', 'prices', 'transport', 'shortage', 'economy', 'budget'];

  let idx = 0, charIdx = 0, borrando = false;

  function tick() {
    const lista  = idiomaActual === 'en' ? palabrasEN : palabrasES;
    const actual = lista[idx % lista.length];

    if (!borrando) {
      charIdx++;
      el.textContent = actual.slice(0, charIdx);
      if (charIdx === actual.length) {
        borrando = true;
        setTimeout(tick, 1600);
        return;
      }
    } else {
      charIdx--;
      el.textContent = actual.slice(0, charIdx);
      if (charIdx === 0) {
        borrando = false;
        idx++;
      }
    }
    setTimeout(tick, borrando ? 50 : 95);
  }
  tick();
}

// ============================================================
// 4. INTERSECTION OBSERVER — ANIMACIONES AL SCROLL
// ============================================================
/**
 * Observa elementos con clase .reveal y los hace visibles
 * cuando entran en el viewport. Solo se activa una vez por elemento.
 */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // una vez es suficiente
      }
    });
  }, { threshold: 0.10 });

  // Aplicar a tarjetas y elementos de secciones
  const selectores = [
    '.ctx-card', '.caso-card', '.stat-card',
    '.formula-card', '.conclusion-item', '.hist-item',
    '.creditos-card', '.feedback-card'
  ];

  selectores.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      // Delay escalonado para efecto cascada
      if (i % 4 === 1) el.classList.add('delay-1');
      if (i % 4 === 2) el.classList.add('delay-2');
      if (i % 4 === 3) el.classList.add('delay-3');
      observer.observe(el);
    });
  });
}

// ============================================================
// 5. ALTO CONTRASTE — CICLO DE 3 TEMAS
// ============================================================
/** Sobreescribe la función toggleTema para incluir el tercer tema. */
const temasDisponibles = ['dark', 'light', 'contrast'];
const temasIconos      = { dark: '☀️', light: '🌙', contrast: '⚡' };
const temasToast       = { dark: '🌙 Modo oscuro', light: '☀️ Modo claro', contrast: '⚡ Alto contraste' };

// Reemplaza el listener del botón de tema
function reinitThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  // Remover listener anterior clonando el botón
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);
  newBtn.addEventListener('click', () => {
    const actual = document.documentElement.getAttribute('data-theme') || 'dark';
    const idx    = temasDisponibles.indexOf(actual);
    const nuevo  = temasDisponibles[(idx + 1) % temasDisponibles.length];
    document.documentElement.setAttribute('data-theme', nuevo);
    localStorage.setItem('tema', nuevo);
    document.getElementById('themeIcon').textContent = temasIconos[nuevo];
    mostrarToast(temasToast[nuevo]);
    actualizarColoresGraficos();
  });
}

// ============================================================
// 6. CALCULAR CON TECLA ENTER
// ============================================================
/**
 * Permite ejecutar el cálculo presionando Enter en cualquier input
 * del panel activo. Mejora la usabilidad notablemente.
 */
function initEnterParaCalcular() {
  const mapa = {
    'tab-carburante':  () => { const m = document.getElementById('btn-modo-n'); if (m && m.classList.contains('active')) calcularCarburante(); else calcularCarburanteInverso(); },
    'tab-transporte':  calcularTransporte,
    'tab-escasez':     calcularEscasez,
    'tab-poder':       calcularPoderAdquisitivo,
  };

  Object.entries(mapa).forEach(([panelId, fn]) => {
    const panel = document.getElementById(panelId);
    if (!panel) return;
    panel.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
        e.preventDefault();
        fn();
      }
    });
  });

  // Precios y presupuesto tienen inputs dinámicos → delegación
  ['tab-precios', 'tab-presupuesto'].forEach(id => {
    const panel = document.getElementById(id);
    if (!panel) return;
    panel.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
        e.preventDefault();
        id === 'tab-precios' ? calcularPrecios() : calcularPresupuesto();
      }
    });
  });
}

// ============================================================
// 7. VALIDACIÓN EN TIEMPO REAL
// ============================================================
/**
 * Agrega validación visual instantánea a un campo.
 * Muestra un mensaje de error debajo del input mientras se escribe.
 *
 * @param {string}   inputId  - ID del input a validar.
 * @param {string}   mensaje  - Texto del error a mostrar.
 * @param {Function} regla    - Función que recibe el valor y retorna boolean.
 */
function validarCampoRT(inputId, mensaje, regla) {
  const input = document.getElementById(inputId);
  if (!input) return;

  // Crear span de error si no existe
  let span = input.parentNode.querySelector('.campo-error-msg');
  if (!span) {
    span = document.createElement('span');
    span.className = 'campo-error-msg';
    span.setAttribute('role', 'alert');
    input.parentNode.appendChild(span);
  }

  input.addEventListener('input', () => {
    const valido = regla(input.value);
    input.classList.toggle('error-field', !valido && input.value !== '');
    span.textContent = valido || input.value === '' ? '' : mensaje;
    span.classList.toggle('visible', !valido && input.value !== '');
  });
}

/** Registra validaciones para todos los simuladores. */
function initValidacionesRT() {
  // Carburante
  validarCampoRT('c_inicial',    'Ingresa un número mayor a 0',          v => parseFloat(v) > 0);
  validarCampoRT('c_consumo',    'El consumo debe ser mayor a 0',        v => parseFloat(v) > 0);
  validarCampoRT('c_reabastece', 'Debe ser menor al consumo diario',     v => parseFloat(v) >= 0);
  validarCampoRT('c_critico',    'Debe ser menor a la reserva inicial',  v => parseFloat(v) >= 0);

  // Transporte
  validarCampoRT('t_normal',    'Ingresa una distancia mayor a 0',   v => parseFloat(v) > 0);
  validarCampoRT('t_desvio',    'Debe ser mayor que la ruta normal',  v => parseFloat(v) > 0);
  validarCampoRT('t_costo_km',  'El costo debe ser mayor a 0',       v => parseFloat(v) > 0);
  validarCampoRT('t_viajes',    'Ingresa al menos 1 viaje',          v => parseFloat(v) >= 1);

  // Presupuesto
  validarCampoRT('pres_total', 'Ingresa un presupuesto mayor a 0', v => parseFloat(v) > 0);

  // Escasez
  validarCampoRT('e_demanda',    'La demanda debe ser mayor a 0',     v => parseFloat(v) > 0);
  validarCampoRT('e_porcentaje', 'Ingresa un porcentaje entre 1-999', v => parseFloat(v) > 0 && parseFloat(v) < 1000);
  validarCampoRT('e_stock',      'El stock debe ser mayor a 0',       v => parseFloat(v) > 0);

  // Poder adquisitivo
  validarCampoRT('pa_ingreso',   'El ingreso debe ser mayor a 0',     v => parseFloat(v) > 0);
  validarCampoRT('pa_gasto_ant', 'El gasto debe ser mayor a 0',       v => parseFloat(v) > 0);
  validarCampoRT('pa_gasto_act', 'El gasto debe ser mayor a 0',       v => parseFloat(v) > 0);
  validarCampoRT('pa_canasta',   'La canasta debe ser mayor a 0',     v => parseFloat(v) > 0);
}

// ============================================================
// 8. AUTO-SAVE DE FORMULARIOS
// ============================================================
/**
 * Guarda los valores de los inputs de un simulador en localStorage.
 * Permite recuperar los datos si el usuario recarga la página.
 *
 * @param {string} sim - ID del simulador (ej: 'carburante').
 */
function autoGuardar(sim) {
  const panel = document.getElementById('tab-' + sim);
  if (!panel) return;
  const datos = {};
  panel.querySelectorAll('input[id]').forEach(el => { datos[el.id] = el.value; });
  localStorage.setItem('autosave_' + sim, JSON.stringify(datos));

  // Mostrar indicador visual
  const dot = document.getElementById('dot-' + sim);
  if (dot) {
    dot.classList.remove('show');
    void dot.offsetWidth; // reflow para reiniciar animación
    dot.classList.add('show');
  }
}

/**
 * Recupera los datos guardados en localStorage y los carga en el formulario.
 * @param {string} sim - ID del simulador.
 */
function autoRecuperar(sim) {
  const raw = localStorage.getItem('autosave_' + sim);
  if (!raw) return;
  try {
    const datos = JSON.parse(raw);
    Object.entries(datos).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el && val) el.value = val;
    });
  } catch (e) { /* silencioso */ }
}

/** Inicializa auto-save en todos los simuladores. */
function initAutoSave() {
  const sims = ['carburante', 'transporte', 'escasez', 'poder'];
  sims.forEach(sim => {
    autoRecuperar(sim);
    const panel = document.getElementById('tab-' + sim);
    if (panel) {
      panel.addEventListener('input', () => autoGuardar(sim), { passive: true });
    }
  });
}

// ============================================================
// 9. EXPORTAR TABLA COMO CSV
// ============================================================
/**
 * Convierte la tabla de resultados de un simulador a CSV y la descarga.
 * Agrega BOM para correcta apertura en Excel con caracteres especiales.
 *
 * @param {string} selector    - Selector CSS de la tabla a exportar.
 * @param {string} nombreBase  - Nombre base del archivo descargado.
 */
function exportarCSV(selector, nombreBase) {
  const tabla = document.querySelector(selector);
  if (!tabla) { mostrarToast('⚠️ Primero realiza un cálculo'); return; }

  const filas = [...tabla.querySelectorAll('tr')];
  if (filas.length === 0) { mostrarToast('⚠️ La tabla está vacía'); return; }

  const csv = filas.map(fila =>
    [...fila.querySelectorAll('th, td')]
      .map(celda => `"${celda.textContent.trim().replace(/"/g, '""')}"`)
      .join(',')
  ).join('\r\n');

  // BOM UTF-8 para que Excel abra correctamente los tildes
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'simucris-' + nombreBase.toLowerCase() + '-' + Date.now() + '.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  mostrarToast('📥 CSV descargado correctamente');
}

// ============================================================
// 10. COMPARTIR RESULTADO POR URL (Deep Link)
// ============================================================
/**
 * Copia al portapapeles una URL con los parámetros del simulador activo.
 * Al abrir el link, la página carga y ejecuta el cálculo automáticamente.
 *
 * @param {string} sim - Nombre del simulador activo.
 */
function compartirResultado(sim) {
  const params = new URLSearchParams({ sim });

  // Capturar campos del simulador activo
  const campos = {
    carburante:  ['c_inicial','c_consumo','c_reabastece','c_critico'],
    transporte:  ['t_normal','t_desvio','t_costo_km','t_viajes'],
    escasez:     ['e_demanda','e_porcentaje','e_stock','e_personas'],
    poder:       ['pa_ingreso','pa_gasto_ant','pa_gasto_act','pa_canasta'],
  };

  if (campos[sim]) {
    campos[sim].forEach(id => {
      const el = document.getElementById(id);
      if (el && el.value) params.set(id, el.value);
    });
  }

  const url = window.location.origin + window.location.pathname + '?' + params.toString();

  navigator.clipboard.writeText(url)
    .then(() => mostrarToast('🔗 Enlace copiado al portapapeles'))
    .catch(() => {
      // Fallback para navegadores sin clipboard API
      prompt('Copia este enlace:', url);
    });
}

/**
 * Lee los parámetros de la URL al cargar la página.
 * Si hay datos, los carga en el formulario y ejecuta el cálculo.
 */
function leerURLParams() {
  const params = new URLSearchParams(window.location.search);
  const sim    = params.get('sim');
  if (!sim) return;

  // Activar el tab correspondiente
  const tabEl = document.querySelector(`.tab[data-tab="${sim}"]`);
  if (tabEl) tabEl.click();

  setTimeout(() => {
    // Poblar los campos con los valores de la URL
    params.forEach((val, key) => {
      if (key === 'sim') return;
      const el = document.getElementById(key);
      if (el) el.value = val;
    });

    // Ejecutar el cálculo correspondiente
    const calculos = {
      carburante: calcularCarburante,
      transporte: calcularTransporte,
      escasez:    calcularEscasez,
      poder:      calcularPoderAdquisitivo,
    };
    if (calculos[sim]) {
      setTimeout(() => { calculos[sim](); mostrarToast('🔗 Cálculo cargado desde enlace compartido'); }, 300);
    }
  }, 250);
}

// ============================================================
// 11. MODO INVERSO — CALCULADORA DE CARBURANTE
// ============================================================
/**
 * Alterna entre el modo normal (¿cuántos días?) y el modo inverso
 * (¿cuánto reabastecimiento necesito para que dure N días?).
 *
 * @param {'normal'|'inverso'} modo - Modo a activar.
 */
function setModoCarburante(modo) {
  const panelNormal  = document.getElementById('panel-normal-carb');
  const panelInverso = document.getElementById('panel-inverso-carb');
  const btnN = document.getElementById('btn-modo-n');
  const btnI = document.getElementById('btn-modo-i');
  const res  = document.getElementById('resultado-carburante');

  if (modo === 'normal') {
    panelNormal.style.display  = '';
    panelInverso.style.display = 'none';
    btnN.classList.add('active');
    btnI.classList.remove('active');
  } else {
    panelNormal.style.display  = 'none';
    panelInverso.style.display = '';
    btnI.classList.add('active');
    btnN.classList.remove('active');
  }
  if (res) res.innerHTML = '';
  destruirGrafico('chart-carburante');
}

/**
 * Calculadora inversa de carburante.
 * Dado un objetivo de días de duración, calcula el reabastecimiento
 * diario mínimo necesario.
 *
 * Fórmula despejada:
 *   R_final = R_ini + Reab×días - Consumo×días ≥ Crítico
 *   Reab = (Crítico - R_ini + Consumo×días) / días
 */
function calcularCarburanteInverso() {
  const elIni = document.getElementById('ci_inicial');
  const elCon = document.getElementById('ci_consumo');
  const elDia = document.getElementById('ci_dias');
  const elCri = document.getElementById('ci_critico');

  const inicial  = parseFloat(elIni.value);
  const consumo  = parseFloat(elCon.value);
  const dias     = parseFloat(elDia.value);
  const critico  = parseFloat(elCri.value);

  let error = false;
  [elIni, elCon, elDia, elCri].forEach(el => {
    if (!esValido(el.value)) { marcarError(el); error = true; }
  });
  if (error) { mostrarToast(t('toast_error')); return; }

  // Fórmula inversa: Reab = (critico - inicial + consumo×días) / días
  const reabNecesario = (critico - inicial + consumo * dias) / dias;
  const reabFinal     = Math.max(0, reabNecesario);

  // Verificar si es físicamente posible
  const esAlcanzable  = reabFinal >= 0;
  const costoDiario   = reabFinal;
  const costoTotal    = reabFinal * dias;

  const nivel  = reabFinal > consumo * 0.8 ? 'critico' : reabFinal > consumo * 0.4 ? 'medio' : 'normal';
  const aClase = nivel === 'critico' ? 'alerta-critica' : nivel === 'medio' ? 'alerta-advertencia' : 'alerta-normal';

  document.getElementById('resultado-carburante').innerHTML = `
    <div class="res-card">
      <p class="res-titulo">🔄 Calculadora Inversa — Reabastecimiento Necesario</p>
      <div class="metricas-grid">
        <div class="metrica">
          <div class="metrica-label">Reabastecimiento diario necesario</div>
          <div class="metrica-valor mv-naranja" id="ci-reab">—</div>
        </div>
        <div class="metrica">
          <div class="metrica-label">Total a reabastecer (${dias} días)</div>
          <div class="metrica-valor mv-azul" id="ci-tot">—</div>
        </div>
        <div class="metrica">
          <div class="metrica-label">Consumo diario</div>
          <div class="metrica-valor">${num(consumo)} L</div>
        </div>
        <div class="metrica">
          <div class="metrica-label">Objetivo de duración</div>
          <div class="metrica-valor mv-verde">${dias} días</div>
        </div>
      </div>
      <div class="alerta ${aClase}">
        ${nivel === 'critico' ? '🚨' : 'ℹ️'} Para que la reserva dure <strong>${dias} días</strong> sin caer por debajo de
        <strong>${num(critico)} L</strong>, se necesita reabastecer <strong>${num(reabFinal.toFixed(0))} L/día</strong>
        (${((reabFinal / consumo) * 100).toFixed(0)}% del consumo diario).
      </div>
      <table class="res-tabla" style="margin-top:1rem">
        <thead><tr><th>Concepto</th><th>Valor</th></tr></thead>
        <tbody>
          <tr><td>Reserva inicial</td><td>${num(inicial)} L</td></tr>
          <tr><td>Consumo diario</td><td>${num(consumo)} L</td></tr>
          <tr><td>Días objetivo</td><td>${dias} días</td></tr>
          <tr><td>Nivel crítico mínimo</td><td>${num(critico)} L</td></tr>
          <tr><td><strong>Reabastecimiento mínimo/día</strong></td><td class="mv-naranja"><strong>${num(reabFinal.toFixed(0))} L</strong></td></tr>
          <tr><td>Total a conseguir en ${dias} días</td><td>${num(costoTotal.toFixed(0))} L</td></tr>
        </tbody>
      </table>
    </div>`;

  animarContador(document.getElementById('ci-reab'), reabFinal, ' L/día');
  animarContador(document.getElementById('ci-tot'), costoTotal, ' L');

  agregarHistorial('Carburante (inverso)', '🔄',
    `Para durar ${dias} días se necesitan ${num(reabFinal.toFixed(0))} L/día de reabastecimiento`, nivel);
  mostrarToast('✅ Cálculo inverso completado');
}

// Ocultar panel inverso por defecto al cargar
document.addEventListener('DOMContentLoaded', () => {
  const pi = document.getElementById('panel-inverso-carb');
  if (pi) pi.style.display = 'none';
});

// ============================================================
// REINICIALIZACIÓN GLOBAL — llamar en DOMContentLoaded
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initScrollBar();
  initTypewriter();
  initScrollReveal();
  initEnterParaCalcular();
  initValidacionesRT();
  initAutoSave();
  reinitThemeToggle();
  leerURLParams();
});

// ============================================================
// MEJORAS v4.0 — NUEVAS FUNCIONALIDADES
// ============================================================

// ============================================================
// ESTADO GLOBAL — Resultados de simuladores para impacto total
// ============================================================
/**
 * Almacena el último resultado numérico de cada simulador.
 * Se actualiza automáticamente cada vez que se hace un cálculo.
 */
const resultadosGlobales = {
  precios:    { extra: 0, calculado: false },
  transporte: { extra: 0, calculado: false },
  poder:      { pct: 0,   calculado: false },
  escasez:    { deficit: 0, calculado: false },
};

// ============================================================
// PANEL DE IMPACTO TOTAL FAMILIAR
// ============================================================
/**
 * Actualiza el panel de impacto total con los resultados
 * de todos los simuladores ejecutados hasta el momento.
 * Se llama automáticamente después de cada cálculo.
 */
function actualizarImpactoTotal() {
  const { precios, transporte, poder } = resultadosGlobales;

  // Actualizar cada tarjeta
  if (precios.calculado) {
    const el = document.getElementById('imp-val-precios');
    const bar = document.getElementById('imp-bar-precios');
    if (el) animarContador(el, precios.extra, ' Bs/mes');
    if (bar) bar.style.width = Math.min(100, (precios.extra / 500) * 100) + '%';
  }

  if (transporte.calculado) {
    const el = document.getElementById('imp-val-transporte');
    const bar = document.getElementById('imp-bar-transporte');
    if (el) animarContador(el, transporte.extra, ' Bs/mes');
    if (bar) bar.style.width = Math.min(100, (transporte.extra / 300) * 100) + '%';
  }

  if (poder.calculado) {
    const el = document.getElementById('imp-val-poder');
    const bar = document.getElementById('imp-bar-poder');
    if (el) el.textContent = poder.pct.toFixed(1) + '%';
    if (bar) bar.style.width = Math.min(100, poder.pct * 2) + '%';
  }

  // Calcular total monetario
  const totalExtra = (precios.calculado ? precios.extra : 0) +
                     (transporte.calculado ? transporte.extra : 0);

  const hayDatos = precios.calculado || transporte.calculado || poder.calculado;

  if (hayDatos) {
    const elTotal = document.getElementById('imp-val-total');
    const elDesc  = document.getElementById('imp-desc-total');

    if (totalExtra > 0 && elTotal) {
      animarContador(elTotal, totalExtra, ' Bs/mes adicionales');
    }

    if (elDesc) {
      const partes = [];
      if (precios.calculado)    partes.push(`precios (+${bs(precios.extra)}/mes)`);
      if (transporte.calculado) partes.push(`transporte (+${bs(transporte.extra)}/mes)`);
      if (poder.calculado)      partes.push(`poder adquisitivo (-${poder.pct.toFixed(1)}%)`);
      elDesc.textContent = 'Contribución: ' + partes.join(' + ');
    }

    // Gráfico de dona de distribución
    renderGraficoImpacto(precios.extra, transporte.extra, poder.pct * 30);
  }
}

/**
 * Renderiza el gráfico de distribución del impacto total.
 * @param {number} gPrecios    - Extra gasto en precios (Bs).
 * @param {number} gTransporte - Extra gasto en transporte (Bs).
 * @param {number} gPoder      - Representación numérica de pérdida poder.
 */
function renderGraficoImpacto(gPrecios, gTransporte, gPoder) {
  const canvas = document.getElementById('chartImpacto');
  if (!canvas) return;

  destruirGrafico('chart-impacto');
  const c = coloresGrafico();

  const datos   = [gPrecios, gTransporte, gPoder].filter(v => v > 0);
  const etiquetas = [];
  const colores   = [];
  if (gPrecios > 0)    { etiquetas.push('Alza de precios');    colores.push(c.accent); }
  if (gTransporte > 0) { etiquetas.push('Transporte extra');   colores.push(c.blue); }
  if (gPoder > 0)      { etiquetas.push('Pérdida poder adq.'); colores.push(c.red); }

  if (datos.length === 0) return;

  graficosActivos['chart-impacto'] = new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: etiquetas,
      datasets: [{
        data: datos,
        backgroundColor: colores,
        borderWidth: 2,
        borderColor: 'transparent',
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: c.text, font: { family: 'DM Sans', size: 11 }, boxWidth: 12 }
        },
        tooltip: {
          backgroundColor: '#181d2a',
          titleColor: '#eef0f7',
          bodyColor: '#7c8699',
        }
      }
    }
  });
}

/** Exporta el panel de impacto como CSV. */
function exportarCSVImpacto() {
  const { precios, transporte, poder } = resultadosGlobales;
  const filas = [
    ['"Concepto"', '"Valor"', '"Unidad"'],
    ['"Alza de precios"', `"${precios.calculado ? precios.extra.toFixed(2) : 'No calculado'}"`, '"Bs/mes extra"'],
    ['"Transporte (desvíos)"', `"${transporte.calculado ? transporte.extra.toFixed(2) : 'No calculado'}"`, '"Bs/mes extra"'],
    ['"Pérdida poder adquisitivo"', `"${poder.calculado ? poder.pct.toFixed(1) : 'No calculado'}"`, '"%"'],
    ['"TOTAL monetario mensual"', `"${(precios.extra + transporte.extra).toFixed(2)}"`, '"Bs/mes"'],
  ];
  const csv  = filas.map(r => r.join(',')).join('\r\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url; a.download = 'simucris-impacto-total.csv'; a.click();
  URL.revokeObjectURL(url);
  mostrarToast('📥 CSV de impacto total descargado');
}

// Interceptar los cálculos existentes para guardar en resultadosGlobales
// Se hace via un proxy post-cálculo — agregamos hooks a las funciones existentes
const _calcularPreciosOrig = calcularPrecios;
window.calcularPrecios = function() {
  _calcularPreciosOrig();
  setTimeout(() => {
    // Leer el resultado del DOM
    const el = document.getElementById('mp-dif');
    if (el) {
      const val = parseFloat(el.textContent.replace(/[^\d.]/g, ''));
      if (!isNaN(val)) {
        resultadosGlobales.precios = { extra: val, calculado: true };
        actualizarImpactoTotal();
      }
    }
  }, 900);
};

const _calcularTransporteOrig = calcularTransporte;
window.calcularTransporte = function() {
  _calcularTransporteOrig();
  setTimeout(() => {
    const el = document.getElementById('mt-mes');
    if (el) {
      const val = parseFloat(el.textContent.replace(/[^\d.]/g, ''));
      if (!isNaN(val)) {
        resultadosGlobales.transporte = { extra: val, calculado: true };
        actualizarImpactoTotal();
      }
    }
  }, 900);
};

const _calcularPoderOrig = calcularPoderAdquisitivo;
window.calcularPoderAdquisitivo = function() {
  _calcularPoderOrig();
  setTimeout(() => {
    const el = document.querySelector('#resultado-poder .mv-rojo');
    if (el) {
      const txt = el.textContent.replace(/[^\d.]/g, '');
      const val = parseFloat(txt);
      if (!isNaN(val)) {
        resultadosGlobales.poder = { pct: val, calculado: true };
        actualizarImpactoTotal();
      }
    }
  }, 900);
};

// ============================================================
// COMPARADOR DE ESCENARIOS
// ============================================================

/** Inicializa las pestañas del comparador. */
function initComparadorTabs() {
  document.querySelectorAll('.comp-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.comp-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.comp-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById('comp-' + tab.dataset.comp);
      if (panel) panel.classList.add('active');
    });
  });
}

/**
 * Genera HTML del resultado de comparación entre dos escenarios.
 * @param {string} labelA  - Etiqueta del escenario A.
 * @param {number} valA    - Valor del escenario A.
 * @param {string} labelB  - Etiqueta del escenario B.
 * @param {number} valB    - Valor del escenario B.
 * @param {string} unidad  - Unidad del valor (ej: 'días', 'Bs/mes').
 * @param {boolean} menorEsMejor - Si true, el menor valor gana.
 * @param {string} idResultado   - ID del contenedor de resultado.
 * @param {HTMLElement} chartEl  - Canvas para el gráfico comparativo.
 */
function mostrarComparacion(labelA, valA, labelB, valB, unidad, menorEsMejor, idResultado, extraA = '', extraB = '') {
  const ganaA = menorEsMejor ? valA <= valB : valA >= valB;
  const dif   = Math.abs(valA - valB);
  const pct   = valB > 0 ? ((dif / valB) * 100).toFixed(1) : '—';

  const cont = document.getElementById(idResultado);
  if (!cont) return;

  cont.innerHTML = `
    <div class="comp-resultado-grid">
      <div class="comp-col">
        <div class="comp-col-label">Escenario A</div>
        <div class="comp-col-val ${ganaA ? 'comp-ganador' : 'comp-perdedor'}">${num(valA.toFixed(1))} <small>${unidad}</small></div>
        ${extraA ? `<div style="font-size:.78rem;color:var(--txt-2);margin-top:.3rem">${extraA}</div>` : ''}
        ${ganaA ? '<div class="comp-ganador-badge">✅ Mejor opción</div>' : ''}
      </div>
      <div class="comp-middle">
        <div class="comp-diferencia">Diferencia<br/><strong>${num(dif.toFixed(1))} ${unidad}</strong><br/>(${pct}%)</div>
      </div>
      <div class="comp-col">
        <div class="comp-col-label">Escenario B</div>
        <div class="comp-col-val ${!ganaA ? 'comp-ganador' : 'comp-perdedor'}">${num(valB.toFixed(1))} <small>${unidad}</small></div>
        ${extraB ? `<div style="font-size:.78rem;color:var(--txt-2);margin-top:.3rem">${extraB}</div>` : ''}
        ${!ganaA ? '<div class="comp-ganador-badge">✅ Mejor opción</div>' : ''}
      </div>
    </div>
    <div class="chart-container" style="height:180px;margin-top:1rem">
      <div class="chart-title">Comparación visual</div>
      <canvas id="chart-comp-${idResultado}"></canvas>
    </div>`;

  // Gráfico de barras comparativo
  setTimeout(() => {
    const canvas = document.getElementById('chart-comp-' + idResultado);
    if (!canvas) return;
    destruirGrafico('comp-' + idResultado);
    const c = coloresGrafico();
    graficosActivos['comp-' + idResultado] = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ['Escenario A', 'Escenario B'],
        datasets: [{
          label: unidad,
          data: [valA, valB],
          backgroundColor: [
            ganaA ? c.green + 'cc' : c.red + 'cc',
            !ganaA ? c.green + 'cc' : c.red + 'cc',
          ],
          borderRadius: 8,
        }]
      },
      options: {
        ...configBaseGrafico(),
        plugins: { ...configBaseGrafico().plugins, legend: { display: false } },
        indexAxis: 'y',
      }
    });
  }, 100);

  mostrarToast('⚡ Comparación completada');
}

/** Compara dos escenarios de carburante. */
function compararCarburante() {
  const a = {
    ini: parseFloat(document.getElementById('ca1_ini').value),
    con: parseFloat(document.getElementById('ca1_con').value),
    rea: parseFloat(document.getElementById('ca1_rea').value),
    cri: parseFloat(document.getElementById('ca1_cri').value),
  };
  const b = {
    ini: parseFloat(document.getElementById('ca2_ini').value),
    con: parseFloat(document.getElementById('ca2_con').value),
    rea: parseFloat(document.getElementById('ca2_rea').value),
    cri: parseFloat(document.getElementById('ca2_cri').value),
  };

  const campos = ['ca1_ini','ca1_con','ca1_rea','ca1_cri','ca2_ini','ca2_con','ca2_rea','ca2_cri'];
  let error = false;
  campos.forEach(id => {
    const el = document.getElementById(id);
    if (!esValido(el.value)) { marcarError(el); error = true; }
  });
  if (error) { mostrarToast(t('toast_error')); return; }

  const diasA = a.con > a.rea ? Math.ceil((a.ini - a.cri) / (a.con - a.rea)) : 999;
  const diasB = b.con > b.rea ? Math.ceil((b.ini - b.cri) / (b.con - b.rea)) : 999;

  mostrarComparacion(
    'A', diasA, 'B', diasB, 'días',
    false, // mayor es mejor
    'comp-result-carburante',
    `Consumo neto: ${num(a.con - a.rea)} L/día`,
    `Consumo neto: ${num(b.con - b.rea)} L/día`
  );
}

/** Compara dos escenarios de precios semanales. */
function compararPrecios() {
  const a = { ant: parseFloat(document.getElementById('cp1_ant').value), act: parseFloat(document.getElementById('cp1_act').value) };
  const b = { ant: parseFloat(document.getElementById('cp2_ant').value), act: parseFloat(document.getElementById('cp2_act').value) };

  ['cp1_ant','cp1_act','cp2_ant','cp2_act'].forEach(id => {
    const el = document.getElementById(id);
    if (!esValido(el.value)) marcarError(el);
  });

  const extraA = a.act - a.ant;
  const extraB = b.act - b.ant;
  const pctA   = ((extraA / a.ant) * 100).toFixed(1);
  const pctB   = ((extraB / b.ant) * 100).toFixed(1);

  mostrarComparacion(
    'A', extraA, 'B', extraB, 'Bs extra/semana',
    true, // menor es mejor
    'comp-result-precios',
    `Aumento: +${pctA}%`,
    `Aumento: +${pctB}%`
  );
}

/** Compara dos rutas alternativas de transporte. */
function compararTransporte() {
  const a = {
    nor: parseFloat(document.getElementById('ct1_nor').value),
    des: parseFloat(document.getElementById('ct1_des').value),
    cos: parseFloat(document.getElementById('ct1_cos').value),
    via: parseFloat(document.getElementById('ct1_via').value),
  };
  const b = {
    nor: parseFloat(document.getElementById('ct2_nor').value),
    des: parseFloat(document.getElementById('ct2_des').value),
    cos: parseFloat(document.getElementById('ct2_cos').value),
    via: parseFloat(document.getElementById('ct2_via').value),
  };

  const extraA = (a.des - a.nor) * a.cos * a.via;
  const extraB = (b.des - b.nor) * b.cos * b.via;

  mostrarComparacion(
    'A', extraA, 'B', extraB, 'Bs/semana extra',
    true,
    'comp-result-transporte',
    `+${(a.des - a.nor).toFixed(1)} km por viaje`,
    `+${(b.des - b.nor).toFixed(1)} km por viaje`
  );
}

// ============================================================
// MODAL DE AYUDA
// ============================================================

/** Abre el modal de ayuda/atajos. */
function abrirModal() {
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

/** Cierra el modal de ayuda. */
function cerrarModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Cerrar al hacer clic fuera del modal
document.getElementById('modalOverlay')?.addEventListener('click', e => {
  if (e.target.id === 'modalOverlay') cerrarModal();
});

// ============================================================
// ATAJOS DE TECLADO GLOBALES
// ============================================================
/**
 * Registra atajos de teclado globales para mejorar la navegación.
 * Ctrl+1..6 → simuladores | Ctrl+T → tema | Ctrl+L → idioma | ? → ayuda
 */
function initAtajosTeclado() {
  const simsOrden = ['carburante','precios','transporte','presupuesto','escasez','poder'];

  document.addEventListener('keydown', e => {
    // Ignorar si el foco está en un input/textarea
    const activo = document.activeElement;
    const enInput = activo && (activo.tagName === 'INPUT' || activo.tagName === 'TEXTAREA' || activo.tagName === 'SELECT');

    // Ctrl+1..6 → cambiar a simulador
    if (e.ctrlKey && e.key >= '1' && e.key <= '6') {
      e.preventDefault();
      const sim  = simsOrden[parseInt(e.key) - 1];
      const tab  = document.querySelector(`.tab[data-tab="${sim}"]`);
      if (tab) {
        tab.click();
        document.getElementById('simuladores').scrollIntoView({ behavior: 'smooth' });
        mostrarToast(`⌨️ Ctrl+${e.key} → ${sim.charAt(0).toUpperCase() + sim.slice(1)}`);
      }
      return;
    }

    // Ctrl+T → tema
    if (e.ctrlKey && e.key.toLowerCase() === 't') {
      e.preventDefault();
      document.getElementById('themeToggle')?.click();
      return;
    }

    // Ctrl+L → idioma
    if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      toggleIdioma();
      return;
    }

    // Ctrl+P → imprimir resultado activo
    if (e.ctrlKey && e.key.toLowerCase() === 'p') {
      e.preventDefault();
      const panelActivo = document.querySelector('.sim-panel.active');
      if (panelActivo) {
        const id    = panelActivo.id.replace('tab-', '');
        const resId = 'resultado-' + id;
        exportarResultado(resId, id.charAt(0).toUpperCase() + id.slice(1));
      }
      return;
    }

    // ? → ayuda (sin Ctrl, sin foco en input)
    if (!enInput && e.key === '?') {
      abrirModal();
      return;
    }

    // Escape → cerrar modal
    if (e.key === 'Escape') {
      cerrarModal();
      return;
    }
  });
}

// ============================================================
// GRÁFICO RADAR — Resumen de los 6 simuladores
// ============================================================
/**
 * Renderiza un gráfico radar que muestra el nivel de criticidad
 * de los 6 escenarios en el panel de estadísticas.
 * Se actualiza cada vez que se realizan cálculos.
 */
function renderRadar() {
  const canvas = document.getElementById('chartRadar');
  if (!canvas) return;

  const datos = [
    stats.porSimulador.carburante,
    stats.porSimulador.precios,
    stats.porSimulador.transporte,
    stats.porSimulador.presupuesto,
    stats.porSimulador.escasez,
    stats.porSimulador.poder,
  ];

  // Solo renderizar si hay datos
  if (datos.every(d => d === 0)) return;

  destruirGrafico('chart-radar');
  const c = coloresGrafico();

  graficosActivos['chart-radar'] = new Chart(canvas, {
    type: 'radar',
    data: {
      labels: ['⛽ Carburante', '🛒 Precios', '🚗 Transporte', '💰 Presupuesto', '😨 Escasez', '📉 Poder Adq.'],
      datasets: [{
        label: 'Simulaciones realizadas',
        data: datos,
        backgroundColor: 'rgba(245,166,35,0.15)',
        borderColor: 'rgba(245,166,35,0.8)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(245,166,35,1)',
        pointRadius: 4,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          beginAtZero: true,
          grid:      { color: c.grid },
          ticks:     { color: c.text, font: { family: 'DM Sans', size: 10 }, backdropColor: 'transparent' },
          pointLabels: { color: c.text, font: { family: 'DM Sans', size: 11 } },
        }
      },
      plugins: {
        legend: { labels: { color: c.text, font: { family: 'DM Sans', size: 12 } } },
        tooltip: { backgroundColor: '#181d2a', titleColor: '#eef0f7', bodyColor: '#7c8699' }
      }
    }
  });
}

// ============================================================
// INICIALIZACIÓN v4.0 — agregar a DOMContentLoaded
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initComparadorTabs();
  initAtajosTeclado();

  // Botón de ayuda
  document.getElementById('helpBtn')?.addEventListener('click', abrirModal);

  // Radar inicial (si hay stats guardadas)
  setTimeout(renderRadar, 500);

  // Actualizar radar cada vez que se ejecute un cálculo
  const radarObserver = new MutationObserver(() => renderRadar());
  const statTotal = document.getElementById('stat-total');
  if (statTotal) radarObserver.observe(statTotal, { childList: true, characterData: true, subtree: true });
});
