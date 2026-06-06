# ⚡ SimuCrisis Bolivia

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=flat&logo=chartdotjs&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat&logo=github&logoColor=white)
![Estado](https://img.shields.io/badge/Estado-Proyecto%20Final-f5a623?style=flat)

**Simulador web interactivo de abastecimiento, precios y economía familiar en Bolivia**

> 🎓 Proyecto Final — Programación Web I

---

## 🗂 Tabla de contenido

- [Descripción](#-descripción)
- [Demo en vivo](#-demo-en-vivo)
- [Simuladores](#-simuladores)
- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Estructura de carpetas](#-estructura-de-carpetas)
- [Instalación local](#-instalación-local)
- [Fórmulas matemáticas](#-fórmulas-matemáticas)
- [Casos de estudio](#-casos-de-estudio)
- [Pruebas unitarias](#-pruebas-unitarias)
- [Créditos](#-créditos)

---

## 📋 Descripción

**SimuCrisis Bolivia** es una herramienta educativa interactiva que permite calcular y visualizar cómo factores como la escasez de carburante, el aumento de precios, los bloqueos viales y los rumores de escasez afectan a las familias bolivianas.

La aplicación utiliza **modelos matemáticos simples** para transformar datos reales en resultados visuales comprensibles, con gráficos interactivos y análisis en tiempo real.

> ⚠️ **Propósito exclusivamente educativo.** No representa ninguna posición política.

---

## 🌐 Demo en vivo

👉 **[Ver la página publicada](#)** ← *(reemplaza con tu URL de GitHub Pages / Netlify)*

👉 **[Ver el repositorio](#)** ← *(reemplaza con tu URL de GitHub)*

---

## 🧮 Simuladores

| # | Escenario | Descripción | Fórmula principal |
|---|-----------|-------------|-------------------|
| A | ⛽ Carburante | Días que dura una reserva de combustible | R_n = R_{n-1} + Reabasto − Consumo |
| B | 🛒 Precios | Impacto del alza de precios en el gasto mensual | % = ((P_act − P_ant) / P_ant) × 100 |
| C | 🚗 Transporte | Costo extra por bloqueos y desvíos de ruta | C_extra = (D_desvío − D_normal) × Costo/km |
| D | 💰 Presupuesto | Verificar si el presupuesto alcanza para la compra | Saldo = Presupuesto − Σ(Precio × Cantidad) |
| E | 😨 Escasez | Impacto de rumores de escasez en el stock | D_nueva = D_normal × (1 + %/100) |
| F | 📉 Poder Adq. | Pérdida del poder adquisitivo familiar | % pérdida = (ΔGasto / Ingreso) × 100 |

---

## ✨ Características

### Funcionales
- ✅ **6 simuladores completos** con cálculos matemáticos reales
- ✅ **Calculadora inversa** en el simulador de carburante
- ✅ **Gráficos Chart.js** en todos los simuladores (líneas, barras, donut)
- ✅ **Exportar resultados** como PDF (ventana de impresión)
- ✅ **Exportar tablas** como archivo CSV descargable
- ✅ **Compartir por URL** — deep link con parámetros del cálculo
- ✅ **Historial de cálculos** persistente con localStorage (últimos 10)
- ✅ **Auto-save de formularios** — los datos se recuperan al recargar
- ✅ **6 casos de estudio** con carga automática de datos

### Interfaz / UX
- ✅ **3 temas**: Oscuro, Claro, Alto Contraste (accesibilidad)
- ✅ **Bilingüe** Español / Inglés con toggle
- ✅ **Diseño responsivo** — móvil (320px), tablet (768px), desktop
- ✅ **Animaciones al scroll** con Intersection Observer API
- ✅ **Efecto typewriter** en el héroe
- ✅ **Barra de progreso de scroll** en la parte superior
- ✅ **Loader de pantalla** al iniciar la aplicación
- ✅ **Tooltips explicativos** en cada campo del formulario
- ✅ **Calcular con Enter** en cualquier input
- ✅ **Validación en tiempo real** mientras el usuario escribe
- ✅ **Contadores animados** al mostrar resultados numéricos
- ✅ **Botón volver arriba** flotante
- ✅ **Toast notifications** para todas las acciones

### Código
- ✅ **HTML5 semántico** — header, nav, main, section, article, footer
- ✅ **CSS externo** con variables CSS para temas
- ✅ **JavaScript externo** con `'use strict'`
- ✅ **JSDoc** en todas las funciones
- ✅ **Estadísticas globales** en tiempo real
- ✅ **Formulario de feedback** con calificación por estrellas

---

## 🛠 Tecnologías

| Tecnología | Uso |
|------------|-----|
| HTML5 | Estructura semántica completa |
| CSS3 | Variables, Grid, Flexbox, Animaciones, Media Queries |
| JavaScript ES6+ | Lógica, DOM, localStorage, Intersection Observer, Clipboard API |
| [Chart.js 4.4](https://www.chartjs.org/) | Gráficos interactivos (CDN) |
| [Google Fonts](https://fonts.google.com/) | Tipografías Syne + DM Sans |
| Git + GitHub | Control de versiones |
| GitHub Pages / Netlify | Publicación |

---

## 📁 Estructura de carpetas

```
proyecto-web-crisis/
│
├── index.html          ← Página principal con toda la estructura HTML5
│
├── css/
│   └── estilos.css     ← Estilos completos (temas, responsivo, animaciones)
│
├── js/
│   ├── script.js       ← Lógica de simuladores, DOM, localStorage, i18n
│   └── tests.js        ← Pruebas unitarias (ver en consola del navegador)
│
├── img/                ← Imágenes del proyecto (capturas, iconos)
│
└── README.md           ← Este archivo
```

---

## 💻 Instalación local

```bash
# 1. Clonar el repositorio
git clone https://github.com/TU_USUARIO/proyecto-web-crisis.git

# 2. Entrar a la carpeta
cd proyecto-web-crisis

# 3. Abrir directamente en el navegador:
#    Doble clic en index.html
#
#    O usar un servidor local (recomendado):
npx serve .
#    → Abre http://localhost:3000
```

> No requiere instalación de dependencias. Todo funciona directamente en el navegador.

---

## 📐 Fórmulas matemáticas

### A — Reserva de carburante (modelo iterativo)
```
R_n = R_{n-1} + Reabastecimiento - Consumo

Días hasta crítico = ⌈(R_inicial - R_crítico) / Consumo_neto⌉
Consumo_neto = Consumo - Reabastecimiento
```

### A inversa — Reabastecimiento necesario
```
Reab_mínimo = (R_crítico - R_inicial + Consumo × días) / días
```

### B — Aumento de precios
```
% aumento = ((P_actual - P_anterior) / P_anterior) × 100
Gasto mensual = Precio × Cantidad
Diferencia = Gasto_actual - Gasto_anterior
```

### C — Costo de transporte
```
Costo_extra_viaje   = (D_desvío - D_normal) × Costo_km
Costo_extra_semana  = Costo_extra_viaje × Viajes_semana
Costo_extra_mes     = Costo_extra_semana × 4
```

### D — Presupuesto familiar
```
Total compra = Σ(Precio_i × Cantidad_i)
Saldo = Presupuesto - Total_compra
```

### E — Nueva demanda por pánico
```
D_nueva = D_normal × (1 + Porcentaje / 100)
Déficit = D_nueva - Stock     (si D_nueva > Stock)
```

### F — Pérdida del poder adquisitivo
```
% pérdida = ((Gasto_actual - Gasto_anterior) / Ingreso) × 100
Saldo_antes = Ingreso - Gasto_anterior
Saldo_ahora = Ingreso - Gasto_actual
```

---

## 🧪 Casos de estudio

La aplicación incluye **6 casos de estudio** del enunciado del proyecto. Cada uno tiene un botón de carga automática.

| Caso | Simulador | Resultado esperado |
|------|-----------|-------------------|
| 01 | ⛽ Carburante | ~9 días al nivel crítico |
| 02 | 🛒 Precios | +78 Bs/mes de diferencia |
| 03 | 🚗 Transporte | +60 Bs/semana adicionales |
| 04 | 💰 Presupuesto | Faltan 80 Bs |
| 05 | 😨 Escasez | Demanda 140 u., stock insuficiente |
| 06 | 📉 Poder adq. | Pérdida del 20% del poder adquisitivo |

---

## 🔬 Pruebas unitarias

El archivo `js/tests.js` contiene **26 pruebas automáticas** que verifican que todas las fórmulas devuelven los resultados correctos.

**Para verlas:**
1. Abre la página en el navegador
2. Presiona `F12` → pestaña **Console**
3. Verás el resumen con ✅ y ❌ de cada prueba

```
=== CASO 01: Reserva de Carburante ===
✅ Días hasta nivel crítico → 9 (esperado: 9)
✅ Consumo neto diario → 900

=== CASO 02: Aumento de Precios ===
✅ Porcentaje aumento arroz: 8→11 Bs → 37.5
...

RESUMEN: 26 pruebas | ✅ 26 pasadas | ❌ 0 fallidas
```

---

## 👤 Créditos

| | |
|---|---|
| **Materia** | Programación Web I |
| **Proyecto** | SimuCrisis Bolivia |
| **Tecnologías** | HTML5 · CSS3 · JavaScript · DOM · Chart.js · localStorage |
| **Propósito** | Herramienta educativa — sin fines políticos |

---

*Proyecto Final — Programación Web I*
