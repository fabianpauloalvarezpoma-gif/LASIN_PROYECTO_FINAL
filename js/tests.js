/**
 * ============================================================
 * SimuCrisis Bolivia — js/tests.js
 * Programación Web I — Proyecto Final
 *
 * Pruebas unitarias básicas para verificar que las fórmulas
 * matemáticas de los 6 simuladores son correctas.
 *
 * Cómo ver los resultados:
 *   Abre la consola del navegador (F12 → Console) y
 *   verás ✅ o ❌ junto a cada prueba.
 * ============================================================
 */

'use strict';

// ============================================================
// MICRO FRAMEWORK DE PRUEBAS
// ============================================================

let _pasadas = 0;
let _fallidas = 0;

/**
 * Verifica que un valor real sea igual al esperado (con tolerancia).
 * @param {string} descripcion - Nombre de la prueba.
 * @param {number} esperado    - Valor que debería dar el cálculo.
 * @param {number} real        - Valor que devuelve la fórmula.
 * @param {number} tolerancia  - Margen de error aceptable (default: 0.1).
 */
function assert(descripcion, esperado, real, tolerancia = 0.1) {
  const ok = Math.abs(real - esperado) <= tolerancia;
  if (ok) {
    console.log(`%c✅ ${descripcion}`, 'color:#10b981;font-weight:500');
    console.log(`   → Resultado: ${real} (esperado: ${esperado})`);
    _pasadas++;
  } else {
    console.error(`❌ ${descripcion}`);
    console.error(`   → Esperado: ${esperado} | Real: ${real} | Diferencia: ${Math.abs(real - esperado).toFixed(4)}`);
    _fallidas++;
  }
}

/**
 * Verifica que un valor booleano sea verdadero.
 * @param {string}  descripcion - Nombre de la prueba.
 * @param {boolean} condicion   - Expresión a evaluar.
 */
function assertTrue(descripcion, condicion) {
  if (condicion) {
    console.log(`%c✅ ${descripcion}`, 'color:#10b981;font-weight:500');
    _pasadas++;
  } else {
    console.error(`❌ ${descripcion}`);
    _fallidas++;
  }
}

// ============================================================
// FUNCIONES PURAS DE LAS FÓRMULAS (sin DOM)
// ============================================================

/** Fórmula A: días hasta nivel crítico */
function diasHastaCritico(inicial, consumo, reabastece, critico) {
  if (consumo <= reabastece) return Infinity;
  const neto = consumo - reabastece;
  return Math.ceil((inicial - critico) / neto);
}

/** Fórmula A inversa: reabastecimiento necesario */
function reabNecesario(inicial, consumo, dias, critico) {
  return Math.max(0, (critico - inicial + consumo * dias) / dias);
}

/** Fórmula B: porcentaje de aumento de precio */
function pctAumento(precioAnt, precioAct) {
  return ((precioAct - precioAnt) / precioAnt) * 100;
}

/** Fórmula B: diferencia de gasto mensual */
function difGasto(precioAnt, precioAct, cantidad) {
  return (precioAct - precioAnt) * cantidad;
}

/** Fórmula C: costo extra semanal por desvío */
function costoExtraSemanal(dNormal, dDesvio, costoKm, viajes) {
  return (dDesvio - dNormal) * costoKm * viajes;
}

/** Fórmula D: saldo del presupuesto */
function saldoPresupuesto(presupuesto, items) {
  const total = items.reduce((s, i) => s + i.precio * i.cantidad, 0);
  return presupuesto - total;
}

/** Fórmula E: nueva demanda por pánico */
function nuevaDemanda(demandaNormal, porcentaje) {
  return demandaNormal * (1 + porcentaje / 100);
}

/** Fórmula F: porcentaje de pérdida del poder adquisitivo */
function pctPerdidaPoder(ingreso, gastoAnt, gastoAct) {
  return ((gastoAct - gastoAnt) / ingreso) * 100;
}

// ============================================================
// PRUEBAS — CASO DE ESTUDIO 01: CARBURANTE
// ============================================================
console.log('%c\n=== CASO 01: Reserva de Carburante ===', 'color:#f5a623;font-weight:700');

assert(
  'Días hasta nivel crítico (10000L, consumo 1200, reabasto 300, crítico 2000)',
  9,                                       // esperado del enunciado (~8.9 → ceil = 9)
  diasHastaCritico(10000, 1200, 300, 2000)
);

assert(
  'Consumo neto diario = consumo - reabastecimiento',
  900,
  1200 - 300
);

assertTrue(
  'Con reabasto >= consumo la reserva no baja',
  diasHastaCritico(10000, 500, 600, 2000) === Infinity
);

// Calculadora inversa
assert(
  'Reabastecimiento para durar 15 días (10000L, consumo 1200, crítico 2000)',
  Math.max(0, (2000 - 10000 + 1200 * 15) / 15),
  reabNecesario(10000, 1200, 15, 2000),
  0.5
);

// ============================================================
// PRUEBAS — CASO DE ESTUDIO 02: PRECIOS
// ============================================================
console.log('%c\n=== CASO 02: Aumento de Precios ===', 'color:#f5a623;font-weight:700');

assert(
  'Porcentaje aumento arroz: 8→11 Bs',
  37.5,
  pctAumento(8, 11)
);

assert(
  'Porcentaje aumento papa: 7→10 Bs',
  42.86,
  pctAumento(7, 10),
  0.1
);

assert(
  'Porcentaje aumento aceite: 12→18 Bs',
  50,
  pctAumento(12, 18)
);

assert(
  'Diferencia gasto arroz (×10 unidades)',
  30,
  difGasto(8, 11, 10)
);

assert(
  'Diferencia gasto papa (×8 unidades)',
  24,
  difGasto(7, 10, 8)
);

assert(
  'Diferencia gasto aceite (×4 unidades)',
  24,
  difGasto(12, 18, 4)
);

assert(
  'Diferencia total mensual (arroz+papa+aceite)',
  78,
  difGasto(8,11,10) + difGasto(7,10,8) + difGasto(12,18,4)
);

// ============================================================
// PRUEBAS — CASO DE ESTUDIO 03: TRANSPORTE
// ============================================================
console.log('%c\n=== CASO 03: Transporte con Desvío ===', 'color:#f5a623;font-weight:700');

assert(
  'Costo extra semanal (10km→16km, 2Bs/km, 5 viajes)',
  60,
  costoExtraSemanal(10, 16, 2, 5)
);

assert(
  'Costo extra mensual (×4 semanas)',
  240,
  costoExtraSemanal(10, 16, 2, 5) * 4
);

assert(
  'Costo extra anual (×12 meses)',
  2880,
  costoExtraSemanal(10, 16, 2, 5) * 4 * 12
);

assert(
  'Costo viaje normal',
  20,
  10 * 2
);

assert(
  'Costo viaje con desvío',
  32,
  16 * 2
);

// ============================================================
// PRUEBAS — CASO DE ESTUDIO 04: PRESUPUESTO
// ============================================================
console.log('%c\n=== CASO 04: Presupuesto Familiar ===', 'color:#f5a623;font-weight:700');

const itemsTest = [
  { precio: 110, cantidad: 1 },
  { precio:  80, cantidad: 1 },
  { precio:  72, cantidad: 1 },
  { precio: 318, cantidad: 1 },
];

assert(
  'Total compra = 580 Bs',
  580,
  itemsTest.reduce((s, i) => s + i.precio * i.cantidad, 0)
);

assert(
  'Saldo con presupuesto 500 Bs (debe ser -80)',
  -80,
  saldoPresupuesto(500, itemsTest)
);

assertTrue(
  'Presupuesto 500 NO alcanza para compra de 580',
  saldoPresupuesto(500, itemsTest) < 0
);

assertTrue(
  'Presupuesto 600 SÍ alcanza para compra de 580',
  saldoPresupuesto(600, itemsTest) >= 0
);

// ============================================================
// PRUEBAS — CASO DE ESTUDIO 05: ESCASEZ
// ============================================================
console.log('%c\n=== CASO 05: Rumor de Escasez ===', 'color:#f5a623;font-weight:700');

assert(
  'Nueva demanda: 100 u. + 40% = 140 u.',
  140,
  nuevaDemanda(100, 40)
);

assert(
  'Incremento por pánico = 40 unidades',
  40,
  nuevaDemanda(100, 40) - 100
);

assertTrue(
  'Stock 120 NO alcanza para nueva demanda de 140',
  120 < nuevaDemanda(100, 40)
);

assertTrue(
  'Stock 150 SÍ alcanza para nueva demanda de 140',
  150 >= nuevaDemanda(100, 40)
);

assert(
  'Déficit = 140 - 120 = 20 unidades',
  20,
  nuevaDemanda(100, 40) - 120
);

// ============================================================
// PRUEBAS — CASO DE ESTUDIO 06: PODER ADQUISITIVO
// ============================================================
console.log('%c\n=== CASO 06: Pérdida del Poder Adquisitivo ===', 'color:#f5a623;font-weight:700');

assert(
  'Porcentaje de pérdida (3000 ingreso, 1800→2400 gasto)',
  20,
  pctPerdidaPoder(3000, 1800, 2400)
);

assert(
  'Saldo antes: 3000 - 1800 = 1200 Bs',
  1200,
  3000 - 1800
);

assert(
  'Saldo ahora: 3000 - 2400 = 600 Bs',
  600,
  3000 - 2400
);

assert(
  'Reducción del saldo disponible = 600 Bs',
  600,
  (3000 - 1800) - (3000 - 2400)
);

// ============================================================
// PRUEBAS EXTRA — CASOS LÍMITE
// ============================================================
console.log('%c\n=== PRUEBAS DE CASOS LÍMITE ===', 'color:#f5a623;font-weight:700');

assertTrue(
  'Consumo = reabasto: la reserva no baja (sin nivel crítico)',
  diasHastaCritico(5000, 300, 300, 0) === Infinity
);

assert(
  'Porcentaje de aumento cuando precio no cambia = 0%',
  0,
  pctAumento(10, 10)
);

assert(
  'Costo extra = 0 si no hay desvío',
  0,
  costoExtraSemanal(10, 10, 2, 5)
);

assert(
  'Saldo 0 cuando gasto exactamente igual al presupuesto',
  0,
  saldoPresupuesto(200, [{ precio: 100, cantidad: 2 }])
);

assert(
  'Nueva demanda sin rumor (0%) = demanda normal',
  100,
  nuevaDemanda(100, 0)
);

// ============================================================
// RESUMEN FINAL
// ============================================================
console.log(
  `\n%c═══════════════════════════════════════`,
  'color:#7c8699'
);
console.log(
  `%c  RESUMEN: ${_pasadas + _fallidas} pruebas | ` +
  `%c✅ ${_pasadas} pasadas %c| ❌ ${_fallidas} fallidas`,
  'color:#eef0f7;font-weight:700',
  'color:#10b981;font-weight:700',
  _fallidas > 0 ? 'color:#ef4444;font-weight:700' : 'color:#10b981;font-weight:700'
);
console.log(
  `%c═══════════════════════════════════════\n`,
  'color:#7c8699'
);
