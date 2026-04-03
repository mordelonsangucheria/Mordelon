// ===================== MÓDULO FINANZAS & STOCK =====================
// Archivo: js/vendedor-finanzas.js
// Secciones:
//   💰 CAJA DEL DÍA  — ventas Mordelón + externas + % para insumos
//   📦 STOCK          — insumos, alertas, historial de reposiciones
//   🔗 RECETAS        — qué insumos consume cada producto del menú
// ===================================================================

import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js';
import {
  getFirestore, doc, getDoc, setDoc, updateDoc, onSnapshot,
  collection, getDocs, addDoc, query, where, orderBy, limit, serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js';

const _FIN_CONFIG = {
  apiKey: "AIzaSyDom7vxzcnnkc5_y3JquIr6TjMp5GX89_0",
  authDomain: "mordelon-52e75.firebaseapp.com",
  projectId: "mordelon-52e75",
  storageBucket: "mordelon-52e75.firebasestorage.app",
  messagingSenderId: "603187538200",
  appId: "1:603187538200:web:8921a78447a2182b5a166d"
};

function _getDB() {
  if (window._fbDB) return window._fbDB;
  if (!window.__finanzasDB) {
    const apps = getApps();
    const app = apps.find(a => a.name === 'finanzas') ||
                initializeApp(_FIN_CONFIG, 'finanzas');
    window.__finanzasDB = getFirestore(app);
  }
  return window.__finanzasDB;
}

// ── Helpers ─────────────────────────────────────────────────────────
const fN = n => Number(n).toLocaleString('es-AR');
const hoy = () => new Date().toISOString().slice(0, 10); // "2025-03-12"

// ════════════════════════════════════════════════════════════════════
//  💰 CAJA DEL DÍA
// ════════════════════════════════════════════════════════════════════

let _cajaData = {
  fecha: hoy(),
  totalMordelon: 0,
  ventasExternas: 0,
  pctInsumos: 30,
  notas: ''
};

// Sumar pedidos de Mordelón del día desde Firestore
async function _calcularTotalMordelon(db) {
  try {
    const snap = await getDocs(collection(db, 'pedidos'));
    const fechaHoy = hoy();
    let total = 0;
    snap.forEach(d => {
      const data = d.data();
      // Filtrar por fecha de hoy
      let ts = data.timestamp;
      if (ts && ts.toDate) ts = ts.toDate();
      else if (ts) ts = new Date(ts);
      else return;
      const fechaPedido = ts.toISOString().slice(0, 10);
      if (fechaPedido === fechaHoy && data.estado !== 'cancelado') {
        total += Number(data.total) || 0;
      }
    });
    return total;
  } catch(e) {
    console.error('Error calculando total Mordelón:', e);
    return 0;
  }
}

async function _cargarCaja(db) {
  try {
    const snap = await getDoc(doc(db, 'finanzas', 'caja-' + hoy()));
    if (snap.exists()) {
      _cajaData = { ..._cajaData, ...snap.data() };
    } else {
      _cajaData.fecha = hoy();
      _cajaData.ventasExternas = 0;
      _cajaData.notas = '';
    }
    // Siempre recalcular total Mordelón en tiempo real
    _cajaData.totalMordelon = await _calcularTotalMordelon(db);
    _renderCaja();
  } catch(e) {
    console.error('Error cargando caja:', e);
  }
}

function _renderCaja() {
  const c = _cajaData;
  const totalReal = (c.totalMordelon || 0) + (c.ventasExternas || 0);
  const apartar   = Math.round(totalReal * (c.pctInsumos || 30) / 100);
  const bolsillo  = totalReal - apartar;

  const el = document.getElementById('finCajaContenido');
  if (!el) return;

  el.innerHTML = `
    <!-- Resumen del día -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px;">
      <div style="background:#0a0a0a;border:1px solid #1a1a1a;border-radius:12px;padding:12px;text-align:center;">
        <div style="font-size:0.58rem;color:#555;letter-spacing:1px;margin-bottom:4px;">🛒 MORDELÓN</div>
        <div style="font-family:'Righteous',cursive;font-size:1.2rem;color:var(--turquesa);">$${fN(c.totalMordelon)}</div>
        <div style="font-size:0.6rem;color:#333;margin-top:2px;">${new Date().toLocaleDateString('es-AR')}</div>
      </div>
      <div style="background:#0a0a0a;border:1px solid #1a1a1a;border-radius:12px;padding:12px;text-align:center;">
        <div style="font-size:0.58rem;color:#555;letter-spacing:1px;margin-bottom:4px;">💵 EXTERNAS</div>
        <div style="font-family:'Righteous',cursive;font-size:1.2rem;color:var(--naranja);">$${fN(c.ventasExternas)}</div>
        <div style="font-size:0.6rem;color:#333;margin-top:2px;">ventas en efectivo</div>
      </div>
    </div>

    <!-- Total real -->
    <div style="background:rgba(61,191,184,.06);border:1.5px solid rgba(61,191,184,.2);border-radius:12px;padding:14px;margin-bottom:14px;text-align:center;">
      <div style="font-size:0.62rem;color:#666;letter-spacing:1px;margin-bottom:4px;">TOTAL REAL DEL DÍA</div>
      <div id="finTotalRealVal" style="font-family:'Righteous',cursive;font-size:1.8rem;color:var(--blanco);">$${fN(totalReal)}</div>
    </div>

    <!-- Distribución -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px;">
      <div style="background:rgba(255,82,82,.06);border:1px solid rgba(255,82,82,.2);border-radius:12px;padding:12px;text-align:center;">
        <div style="font-size:0.58rem;color:#c44;letter-spacing:1px;margin-bottom:4px;">📦 APARTAR INSUMOS</div>
        <div id="finApartarVal" style="font-family:'Righteous',cursive;font-size:1.2rem;color:#ff5252;">$${fN(apartar)}</div>
        <div style="font-size:0.6rem;color:#555;margin-top:2px;"><span id="finPctInsVal">${c.pctInsumos}</span>% del total</div>
      </div>
      <div style="background:rgba(102,255,102,.06);border:1px solid rgba(102,255,102,.15);border-radius:12px;padding:12px;text-align:center;">
        <div style="font-size:0.58rem;color:#4a4;letter-spacing:1px;margin-bottom:4px;">💸 PARA VOS</div>
        <div id="finBolsilloVal" style="font-family:'Righteous',cursive;font-size:1.2rem;color:#66ff66;">$${fN(bolsillo)}</div>
        <div style="font-size:0.6rem;color:#555;margin-top:2px;"><span id="finPctBolVal">${100 - c.pctInsumos}</span>% del total</div>
      </div>
    </div>

    <!-- Controles -->
    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">

      <!-- Ajuste total Mordelón -->
      <div>
        <div style="font-size:0.65rem;color:#666;margin-bottom:5px;">🛒 Ajustar total Mordelón ($) <span style="color:#333;font-size:0.6rem;">(si algún pedido falló en la app)</span>:</div>
        <input id="finTotalMordelon" type="text" inputmode="numeric"
          value="${c.totalMordelon || 0}"
          style="width:100%;box-sizing:border-box;background:#111;border:1.5px solid rgba(61,191,184,.3);color:var(--turquesa);border-radius:10px;padding:9px 12px;font-size:0.9rem;font-family:'Righteous',cursive;outline:none;"
          oninput="window.finActualizarMordelon(this.value)"/>
      </div>

      <!-- Ventas externas -->
      <div>
        <div style="font-size:0.65rem;color:#666;margin-bottom:5px;">💵 Ventas fuera de Mordelón ($):</div>
        <div style="display:flex;gap:8px;">
          <input id="finVentasExt" type="text" inputmode="numeric"
            value="${c.ventasExternas || 0}"
            style="flex:1;background:#111;border:1.5px solid #2a2a2a;color:var(--blanco);border-radius:10px;padding:9px 12px;font-size:0.9rem;font-family:'Righteous',cursive;outline:none;"
            oninput="window.finActualizarExternas(this.value)"/>
          <button onclick="window.finGuardarCaja()"
            style="background:var(--turquesa);border:none;color:#111;border-radius:10px;padding:9px 16px;font-family:'Righteous',cursive;font-size:0.78rem;cursor:pointer;font-weight:800;white-space:nowrap;">
            💾 Guardar
          </button>
        </div>
      </div>

      <!-- % insumos -->
      <div>
        <div style="font-size:0.65rem;color:#666;margin-bottom:5px;">📦 % a apartar para insumos: <strong id="finPctLabel" style="color:var(--naranja);">${c.pctInsumos}%</strong></div>
        <input type="range" min="5" max="70" step="5" value="${c.pctInsumos}"
          style="width:100%;accent-color:var(--naranja);"
          oninput="window.finCambiarPct(this.value)"/>
        <div style="display:flex;justify-content:space-between;font-size:0.58rem;color:#333;margin-top:2px;">
          <span>5%</span><span>70%</span>
        </div>
      </div>

      <!-- Notas del día -->
      <div>
        <div style="font-size:0.65rem;color:#666;margin-bottom:5px;">📝 Notas del día:</div>
        <textarea id="finNotas" rows="2" placeholder="Gastos extras, observaciones..."
          style="width:100%;box-sizing:border-box;background:#111;border:1.5px solid #2a2a2a;color:#aaa;border-radius:10px;padding:9px 12px;font-size:0.78rem;font-family:inherit;resize:none;outline:none;"
          oninput="window.finActualizarNotas(this.value)">${c.notas || ''}</textarea>
      </div>
    </div>

    <div id="finCajaMsg" style="font-size:0.7rem;min-height:14px;text-align:center;"></div>`;
}

window.finActualizarMordelon = function(val) {
  _cajaData.totalMordelon = parseFloat(val.replace(/[^0-9.]/g, '')) || 0;
  _actualizarTotalesCaja();
};
window.finActualizarExternas = function(val) {
  _cajaData.ventasExternas = parseFloat(val.replace(/[^0-9.]/g, '')) || 0;
  _actualizarTotalesCaja();
};
window.finCambiarPct = function(val) {
  _cajaData.pctInsumos = parseInt(val);
  document.getElementById('finPctLabel').textContent = val + '%';
  _actualizarTotalesCaja();
};

// Solo actualiza los números calculados sin rerenderizar el HTML completo
function _actualizarTotalesCaja() {
  const c = _cajaData;
  const totalReal = (c.totalMordelon || 0) + (c.ventasExternas || 0);
  const apartar   = Math.round(totalReal * (c.pctInsumos || 30) / 100);
  const bolsillo  = totalReal - apartar;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = '$' + fN(val); };
  set('finTotalRealVal', totalReal);
  set('finApartarVal',   apartar);
  set('finBolsilloVal',  bolsillo);
  const pctIns = document.getElementById('finPctInsVal');
  const pctBol = document.getElementById('finPctBolVal');
  if (pctIns) pctIns.textContent = c.pctInsumos + '%';
  if (pctBol) pctBol.textContent = (100 - c.pctInsumos) + '%';
}
window.finActualizarNotas = function(val) {
  _cajaData.notas = val;
};
window.finGuardarCaja = async function() {
  const db = _getDB();
  const msgEl = document.getElementById('finCajaMsg');
  try {
    await setDoc(doc(db, 'finanzas', 'caja-' + hoy()), {
      fecha: hoy(),
      totalMordelon: _cajaData.totalMordelon,
      ventasExternas: _cajaData.ventasExternas,
      pctInsumos: _cajaData.pctInsumos,
      notas: _cajaData.notas,
      guardadoEn: Date.now()
    });
    if (msgEl) { msgEl.style.color = 'var(--verde)'; msgEl.textContent = '✅ Caja guardada'; }
    setTimeout(() => { if (msgEl) msgEl.textContent = ''; }, 2500);
  } catch(e) {
    if (msgEl) { msgEl.style.color = 'var(--rojo)'; msgEl.textContent = '❌ Error al guardar'; }
  }
};

// ════════════════════════════════════════════════════════════════════
//  📦 STOCK DE INSUMOS
// ════════════════════════════════════════════════════════════════════

let _stockItems = []; // [{ id, nombre, cantidad, unidad, alertaEn, emoji }]

async function _cargarStock(db) {
  try {
    const snap = await getDoc(doc(db, 'finanzas', 'stock'));
    if (snap.exists()) {
      _stockItems = snap.data().items || [];
    } else {
      // Stock inicial de ejemplo
      _stockItems = [
        { id: 1, nombre: 'Bolsas de cartón', unidad: 'unidades', cantidad: 50, alertaEn: 10, emoji: '📦' },
        { id: 2, nombre: 'Tarritos de salsa', unidad: 'unidades', cantidad: 30, alertaEn: 8, emoji: '🫙' },
        { id: 3, nombre: 'Papel térmico', unidad: 'rollos', cantidad: 5, alertaEn: 2, emoji: '🧻' },
        { id: 4, nombre: 'Guantes descartables', unidad: 'pares', cantidad: 20, alertaEn: 5, emoji: '🧤' },
      ];
      await _guardarStock(db);
    }
    _renderStock();
  } catch(e) {
    console.error('Error cargando stock:', e);
  }
}

async function _guardarStock(db) {
  await setDoc(doc(db, 'finanzas', 'stock'), { items: _stockItems, actualizadoEn: Date.now() });
}

function _renderStock() {
  const el = document.getElementById('finStockContenido');
  if (!el) return;

  const alertas = _stockItems.filter(i => i.cantidad <= i.alertaEn);

  el.innerHTML = `
    <!-- Alertas -->
    ${alertas.length ? `
    <div style="background:rgba(255,82,82,.08);border:1px solid rgba(255,82,82,.25);border-radius:12px;padding:10px 14px;margin-bottom:12px;">
      <div style="font-size:0.65rem;color:#ff5252;font-weight:800;margin-bottom:4px;">⚠️ STOCK BAJO</div>
      ${alertas.map(a => `
        <div style="font-size:0.75rem;color:#aaa;padding:2px 0;">
          ${a.emoji} ${a.nombre}: <strong style="color:#ff5252;">${a.cantidad} ${a.unidad}</strong>
        </div>`).join('')}
    </div>` : ''}

    <!-- Lista de ítems -->
    <div id="finStockLista" style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px;">
      ${_stockItems.map(item => `
        <div style="background:#0a0a0a;border:1px solid ${item.cantidad <= item.alertaEn ? 'rgba(255,82,82,.3)' : '#1a1a1a'};border-radius:12px;padding:10px 12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="font-size:1rem;">${item.emoji}</span>
              <span style="font-size:0.8rem;font-weight:800;color:var(--blanco);">${item.nombre}</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <button onclick="window.finAjustarStock(${item.id}, -1)"
                style="background:#1a1a1a;border:1px solid #333;color:#aaa;border-radius:8px;width:28px;height:28px;cursor:pointer;font-size:1rem;line-height:1;">−</button>
              <span style="font-family:'Righteous',cursive;font-size:1rem;color:${item.cantidad <= item.alertaEn ? '#ff5252' : 'var(--turquesa)'};min-width:32px;text-align:center;">${item.cantidad}</span>
              <button onclick="window.finAjustarStock(${item.id}, 1)"
                style="background:#1a1a1a;border:1px solid #333;color:#aaa;border-radius:8px;width:28px;height:28px;cursor:pointer;font-size:1rem;line-height:1;">+</button>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.62rem;color:#444;">${item.unidad} · alerta en ≤${item.alertaEn}</span>
            <div style="display:flex;gap:6px;">
              <button onclick="window.finReponerStock(${item.id})"
                style="background:rgba(61,191,184,.1);border:1px solid rgba(61,191,184,.2);color:var(--turquesa);border-radius:8px;padding:3px 10px;font-size:0.65rem;cursor:pointer;">
                📥 Reponer
              </button>
              <button onclick="window.finEditarItem(${item.id})"
                style="background:#111;border:1px solid #2a2a2a;color:#555;border-radius:8px;padding:3px 10px;font-size:0.65rem;cursor:pointer;">
                ✏️
              </button>
              <button onclick="window.finEliminarItem(${item.id})"
                style="background:#111;border:1px solid #2a2a2a;color:#555;border-radius:8px;padding:3px 10px;font-size:0.65rem;cursor:pointer;">
                🗑️
              </button>
            </div>
          </div>
        </div>`).join('')}
    </div>

    <!-- Agregar nuevo ítem -->
    <div style="background:#0a0a0a;border:1px dashed #2a2a2a;border-radius:12px;padding:12px;margin-bottom:10px;">
      <div style="font-size:0.65rem;color:#555;margin-bottom:8px;font-weight:800;">➕ NUEVO INSUMO</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px;">
        <input id="finNuevoEmoji" placeholder="Emoji" maxlength="2" value="📦"
          style="background:#111;border:1.5px solid #2a2a2a;color:var(--blanco);border-radius:8px;padding:7px 10px;font-size:0.85rem;outline:none;text-align:center;"/>
        <input id="finNuevoNombre" placeholder="Nombre del insumo"
          style="background:#111;border:1.5px solid #2a2a2a;color:var(--blanco);border-radius:8px;padding:7px 10px;font-size:0.78rem;outline:none;font-family:inherit;"/>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:8px;">
        <input id="finNuevoCantidad" type="number" min="0" placeholder="Cantidad" value="0"
          style="background:#111;border:1.5px solid #2a2a2a;color:var(--blanco);border-radius:8px;padding:7px 10px;font-size:0.78rem;outline:none;"/>
        <input id="finNuevoUnidad" placeholder="Unidad" value="unidades"
          style="background:#111;border:1.5px solid #2a2a2a;color:var(--blanco);border-radius:8px;padding:7px 10px;font-size:0.78rem;outline:none;font-family:inherit;"/>
        <input id="finNuevoAlerta" type="number" min="0" placeholder="Alerta en" value="5"
          style="background:#111;border:1.5px solid #2a2a2a;color:var(--blanco);border-radius:8px;padding:7px 10px;font-size:0.78rem;outline:none;"/>
      </div>
      <button onclick="window.finAgregarItem()"
        style="width:100%;background:var(--naranja);border:none;color:#111;border-radius:10px;padding:9px;font-family:'Righteous',cursive;font-size:0.8rem;cursor:pointer;font-weight:800;">
        ➕ AGREGAR INSUMO
      </button>
    </div>

    <!-- Historial -->
    <button onclick="window.finVerHistorial()"
      style="width:100%;background:transparent;border:1px solid #222;color:#555;border-radius:10px;padding:8px;font-size:0.72rem;cursor:pointer;margin-bottom:4px;">
      📋 Ver historial de reposiciones
    </button>
    <div id="finHistorialContenido" style="display:none;"></div>
    <div id="finStockMsg" style="font-size:0.7rem;min-height:14px;text-align:center;margin-top:4px;"></div>`;
}

window.finAjustarStock = async function(id, delta) {
  const item = _stockItems.find(i => i.id === id);
  if (!item) return;
  item.cantidad = Math.max(0, item.cantidad + delta);
  const db = _getDB();
  await _guardarStock(db);
  _renderStock();
};

window.finReponerStock = async function(id) {
  const item = _stockItems.find(i => i.id === id);
  if (!item) return;
  const cantStr = prompt(`📥 Reponer "${item.nombre}"\nCantidad actual: ${item.cantidad} ${item.unidad}\n¿Cuánto agregás?`);
  if (!cantStr || isNaN(cantStr)) return;
  const cant = parseInt(cantStr);
  if (cant <= 0) return;
  item.cantidad += cant;
  const db = _getDB();
  await _guardarStock(db);
  // Guardar en historial
  await addDoc(collection(db, 'finanzas-historial'), {
    tipo: 'reposicion',
    insumoId: id,
    insumoNombre: item.nombre,
    cantidad: cant,
    unidad: item.unidad,
    timestamp: Date.now(),
    fecha: hoy()
  });
  _renderStock();
  const msgEl = document.getElementById('finStockMsg');
  if (msgEl) { msgEl.style.color = 'var(--verde)'; msgEl.textContent = `✅ +${cant} ${item.unidad} agregados a "${item.nombre}"`; }
  setTimeout(() => { if (msgEl) msgEl.textContent = ''; }, 3000);
};

window.finAgregarItem = async function() {
  const emoji    = (document.getElementById('finNuevoEmoji')?.value || '📦').trim();
  const nombre   = (document.getElementById('finNuevoNombre')?.value || '').trim();
  const cantidad = parseInt(document.getElementById('finNuevoCantidad')?.value) || 0;
  const unidad   = (document.getElementById('finNuevoUnidad')?.value || 'unidades').trim();
  const alertaEn = parseInt(document.getElementById('finNuevoAlerta')?.value) || 5;
  if (!nombre) return;
  const id = Date.now();
  _stockItems.push({ id, nombre, cantidad, unidad, alertaEn, emoji });
  const db = _getDB();
  await _guardarStock(db);
  _renderStock();
};

window.finEditarItem = function(id) {
  const item = _stockItems.find(i => i.id === id);
  if (!item) return;
  const nuevoNombre = prompt(`✏️ Nombre del insumo:`, item.nombre);
  if (nuevoNombre === null) return;
  const nuevaAlerta = prompt(`⚠️ Alertar cuando queden menos de (actual: ${item.alertaEn}):`, item.alertaEn);
  if (nuevaAlerta === null) return;
  item.nombre   = nuevoNombre.trim() || item.nombre;
  item.alertaEn = parseInt(nuevaAlerta) || item.alertaEn;
  const db = _getDB();
  _guardarStock(db);
  _renderStock();
};

window.finEliminarItem = async function(id) {
  const item = _stockItems.find(i => i.id === id);
  if (!item) return;
  if (!confirm(`🗑️ ¿Eliminar "${item.nombre}" del stock?`)) return;
  _stockItems = _stockItems.filter(i => i.id !== id);
  const db = _getDB();
  await _guardarStock(db);
  _renderStock();
};

window.finVerHistorial = async function() {
  const contBtn = document.querySelector('[onclick="window.finVerHistorial()"]');
  const cont = document.getElementById('finHistorialContenido');
  if (!cont) return;

  if (cont.style.display !== 'none') {
    cont.style.display = 'none';
    if (contBtn) contBtn.textContent = '📋 Ver historial de reposiciones';
    return;
  }

  cont.style.display = 'block';
  cont.innerHTML = '<div style="font-size:0.72rem;color:#555;padding:8px;">Cargando...</div>';
  if (contBtn) contBtn.textContent = '📋 Ocultar historial';

  const db = _getDB();
  try {
    const snap = await getDocs(collection(db, 'finanzas-historial'));
    const registros = [];
    snap.forEach(d => registros.push(d.data()));
    registros.sort((a, b) => b.timestamp - a.timestamp);
    const ultimos = registros.slice(0, 30);

    if (!ultimos.length) {
      cont.innerHTML = '<div style="font-size:0.72rem;color:#444;padding:8px;text-align:center;">Sin reposiciones registradas</div>';
      return;
    }

    cont.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:4px;margin-top:8px;">
        ${ultimos.map(r => {
          const fecha = new Date(r.timestamp).toLocaleDateString('es-AR', { day:'2-digit', month:'2-digit' });
          const hora  = new Date(r.timestamp).toLocaleTimeString('es-AR', { hour:'2-digit', minute:'2-digit' });
          return `
          <div style="display:flex;justify-content:space-between;align-items:center;background:#0a0a0a;border-radius:8px;padding:7px 10px;">
            <div>
              <span style="font-size:0.75rem;color:#aaa;font-weight:800;">${r.insumoNombre}</span>
              <span style="font-size:0.65rem;color:#555;margin-left:6px;">+${r.cantidad} ${r.unidad}</span>
            </div>
            <span style="font-size:0.62rem;color:#444;">${fecha} ${hora}</span>
          </div>`;
        }).join('')}
      </div>`;
  } catch(e) {
    cont.innerHTML = '<div style="font-size:0.72rem;color:var(--rojo);padding:8px;">Error al cargar</div>';
  }
};

// ════════════════════════════════════════════════════════════════════
//  🔗 RECETAS (insumos por producto — descuento manual)
// ════════════════════════════════════════════════════════════════════

let _recetas = {}; // { 'nombre-producto': [{ insumoId, cantidad }] }
let _menuItems = []; // productos del menú para seleccionar

async function _cargarRecetas(db) {
  try {
    const [recSnap, menuSnap] = await Promise.all([
      getDoc(doc(db, 'finanzas', 'recetas')),
      getDoc(doc(db, 'config', 'menu'))
    ]);
    if (recSnap.exists()) _recetas = recSnap.data().recetas || {};
    if (menuSnap.exists()) {
      const data = menuSnap.data();
      _menuItems = data.items || data.productos || [];
    }
    _renderRecetas();
  } catch(e) {
    console.error('Error cargando recetas:', e);
    _renderRecetas();
  }
}

function _renderRecetas() {
  const el = document.getElementById('finRecetasContenido');
  if (!el) return;

  const productosConReceta = Object.keys(_recetas);

  el.innerHTML = `
    <div style="font-size:0.7rem;color:#555;margin-bottom:12px;line-height:1.5;">
      Definí qué insumos consume cada producto. Luego usá el botón <strong style="color:var(--turquesa);">⚡ Descontar</strong> para restar del stock cuando completás pedidos.
    </div>

    <!-- Descontar por pedido manual -->
    <div style="background:rgba(255,152,0,.06);border:1px solid rgba(255,152,0,.2);border-radius:12px;padding:12px;margin-bottom:14px;">
      <div style="font-size:0.65rem;color:var(--naranja);font-weight:800;margin-bottom:8px;">⚡ DESCONTAR INSUMOS POR PEDIDO</div>
      <div style="font-size:0.68rem;color:#666;margin-bottom:8px;">Ingresá qué vendiste hoy para descontar del stock:</div>
      <div id="finDescontarLista" style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px;">
        ${_menuItems.length ? _menuItems.filter(p => _recetas[p.nombre]).map(p => `
          <div style="display:flex;justify-content:space-between;align-items:center;background:#0a0a0a;border-radius:8px;padding:8px 10px;">
            <span style="font-size:0.78rem;color:#aaa;">${p.emoji || '🍔'} ${p.nombre}</span>
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="font-size:0.65rem;color:#444;">cant:</span>
              <input type="number" min="0" value="0" id="finDesc_${p.nombre.replace(/\s/g,'_')}"
                style="width:50px;background:#111;border:1px solid #2a2a2a;color:var(--blanco);border-radius:6px;padding:4px 6px;font-size:0.8rem;text-align:center;outline:none;"/>
            </div>
          </div>`).join('') : '<div style="font-size:0.72rem;color:#444;text-align:center;padding:8px;">Agregá recetas abajo para habilitar el descuento</div>'}
      </div>
      <button onclick="window.finDescontarPedido()"
        style="width:100%;background:var(--naranja);border:none;color:#111;border-radius:10px;padding:9px;font-family:'Righteous',cursive;font-size:0.8rem;cursor:pointer;font-weight:800;">
        ⚡ DESCONTAR DEL STOCK
      </button>
      <div id="finDescMsg" style="font-size:0.7rem;min-height:14px;text-align:center;margin-top:4px;"></div>
    </div>

    <!-- Recetas existentes -->
    ${productosConReceta.length ? `
    <div style="margin-bottom:12px;">
      <div style="font-size:0.65rem;color:#555;font-weight:800;margin-bottom:8px;">RECETAS DEFINIDAS</div>
      ${productosConReceta.map(prod => {
        const receta = _recetas[prod] || [];
        return `
        <div style="background:#0a0a0a;border:1px solid #1a1a1a;border-radius:10px;padding:8px 12px;margin-bottom:6px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:0.78rem;font-weight:800;color:var(--blanco);">🍔 ${prod}</span>
            <button onclick="window.finEliminarReceta('${prod.replace(/'/g,"\\'")}')"
              style="background:transparent;border:none;color:#444;cursor:pointer;font-size:0.7rem;">🗑️</button>
          </div>
          <div style="margin-top:4px;">
            ${receta.map(r => {
              const ins = _stockItems.find(s => s.id === r.insumoId);
              return ins ? `<span style="font-size:0.65rem;color:#555;margin-right:8px;">· ${ins.emoji} ${ins.nombre} ×${r.cantidad}</span>` : '';
            }).join('')}
          </div>
        </div>`;
      }).join('')}
    </div>` : ''}

    <!-- Agregar receta -->
    <div style="background:#0a0a0a;border:1px dashed #2a2a2a;border-radius:12px;padding:12px;">
      <div style="font-size:0.65rem;color:#555;font-weight:800;margin-bottom:8px;">➕ NUEVA RECETA</div>
      <div style="margin-bottom:6px;">
        <div style="font-size:0.62rem;color:#444;margin-bottom:4px;">Producto del menú:</div>
        <select id="finRecetaProducto"
          style="width:100%;background:#111;border:1.5px solid #2a2a2a;color:var(--blanco);border-radius:8px;padding:8px;font-size:0.78rem;outline:none;cursor:pointer;font-family:inherit;">
          <option value="">— Seleccioná un producto —</option>
          ${_menuItems.map(p => `<option value="${p.nombre}">${p.emoji || ''} ${p.nombre}</option>`).join('')}
          <option value="__manual__">✍️ Escribir nombre manualmente</option>
        </select>
      </div>
      <div id="finRecetaNombreManualWrap" style="display:none;margin-bottom:6px;">
        <input id="finRecetaNombreManual" placeholder="Nombre del producto..."
          style="width:100%;box-sizing:border-box;background:#111;border:1.5px solid #2a2a2a;color:var(--blanco);border-radius:8px;padding:8px;font-size:0.78rem;outline:none;font-family:inherit;"/>
      </div>
      <div style="font-size:0.62rem;color:#444;margin-bottom:6px;">Insumos que consume (por unidad):</div>
      <div id="finRecetaInsumos" style="display:flex;flex-direction:column;gap:4px;margin-bottom:8px;">
        ${_stockItems.map(ins => `
          <div style="display:flex;align-items:center;gap:8px;background:#111;border-radius:8px;padding:6px 10px;">
            <span style="font-size:0.8rem;">${ins.emoji}</span>
            <span style="flex:1;font-size:0.72rem;color:#aaa;">${ins.nombre}</span>
            <input type="number" min="0" value="0" id="finRecetaIns_${ins.id}"
              style="width:50px;background:#0a0a0a;border:1px solid #2a2a2a;color:var(--blanco);border-radius:6px;padding:4px 6px;font-size:0.8rem;text-align:center;outline:none;"/>
            <span style="font-size:0.62rem;color:#333;">${ins.unidad}</span>
          </div>`).join('')}
      </div>
      <button onclick="window.finGuardarReceta()"
        style="width:100%;background:var(--turquesa);border:none;color:#111;border-radius:10px;padding:9px;font-family:'Righteous',cursive;font-size:0.8rem;cursor:pointer;font-weight:800;">
        💾 GUARDAR RECETA
      </button>
      <div id="finRecetaMsg" style="font-size:0.7rem;min-height:14px;text-align:center;margin-top:4px;"></div>
    </div>`;

  // Mostrar/ocultar campo manual
  const sel = document.getElementById('finRecetaProducto');
  if (sel) sel.addEventListener('change', function() {
    const wrap = document.getElementById('finRecetaNombreManualWrap');
    if (wrap) wrap.style.display = this.value === '__manual__' ? 'block' : 'none';
  });
}

window.finDescontarPedido = async function() {
  const db = _getDB();
  const msgEl = document.getElementById('finDescMsg');
  let huboDescuento = false;
  let resumen = [];

  for (const prod of _menuItems.filter(p => _recetas[p.nombre])) {
    const key = prod.nombre.replace(/\s/g, '_');
    const cantEl = document.getElementById('finDesc_' + key);
    if (!cantEl) continue;
    const cant = parseInt(cantEl.value) || 0;
    if (cant <= 0) continue;

    const receta = _recetas[prod.nombre] || [];
    for (const r of receta) {
      const item = _stockItems.find(s => s.id === r.insumoId);
      if (!item) continue;
      item.cantidad = Math.max(0, item.cantidad - (r.cantidad * cant));
      resumen.push(`${item.emoji} ${item.nombre}: −${r.cantidad * cant}`);
      huboDescuento = true;
    }
    cantEl.value = 0;
  }

  if (!huboDescuento) {
    if (msgEl) { msgEl.style.color = '#555'; msgEl.textContent = 'Ingresá cantidades para descontar'; }
    return;
  }

  await _guardarStock(db);
  await addDoc(collection(db, 'finanzas-historial'), {
    tipo: 'descuento-pedido',
    resumen,
    timestamp: Date.now(),
    fecha: hoy()
  });

  _renderStock();
  _renderRecetas();
  if (msgEl) {
    msgEl.style.color = 'var(--verde)';
    msgEl.textContent = '✅ ' + resumen.join(' · ');
    setTimeout(() => { if (msgEl) msgEl.textContent = ''; }, 4000);
  }
};

window.finGuardarReceta = async function() {
  const db = _getDB();
  const msgEl = document.getElementById('finRecetaMsg');
  const sel = document.getElementById('finRecetaProducto');
  let prod = sel?.value;
  if (prod === '__manual__') {
    prod = document.getElementById('finRecetaNombreManual')?.value.trim();
  }
  if (!prod) {
    if (msgEl) { msgEl.style.color = 'var(--rojo)'; msgEl.textContent = '⚠️ Seleccioná un producto'; }
    return;
  }
  const insumosReceta = [];
  for (const ins of _stockItems) {
    const cantEl = document.getElementById('finRecetaIns_' + ins.id);
    const cant = parseInt(cantEl?.value) || 0;
    if (cant > 0) insumosReceta.push({ insumoId: ins.id, cantidad: cant });
  }
  if (!insumosReceta.length) {
    if (msgEl) { msgEl.style.color = 'var(--rojo)'; msgEl.textContent = '⚠️ Agregá al menos un insumo'; }
    return;
  }
  _recetas[prod] = insumosReceta;
  await setDoc(doc(db, 'finanzas', 'recetas'), { recetas: _recetas });
  if (msgEl) { msgEl.style.color = 'var(--verde)'; msgEl.textContent = '✅ Receta guardada'; }
  setTimeout(() => { if (msgEl) msgEl.textContent = ''; }, 2500);
  _renderRecetas();
};

window.finEliminarReceta = async function(prod) {
  if (!confirm(`🗑️ ¿Eliminar receta de "${prod}"?`)) return;
  delete _recetas[prod];
  const db = _getDB();
  await setDoc(doc(db, 'finanzas', 'recetas'), { recetas: _recetas });
  _renderRecetas();
};

// ════════════════════════════════════════════════════════════════════
//  RENDER PRINCIPAL — inyecta el HTML en el vendedor
// ════════════════════════════════════════════════════════════════════

window.finanzasRenderPanel = function() {
  const cont = document.getElementById('finanzasPanelVendedor');
  if (!cont) return;

  cont.innerHTML = `
    <!-- 💰 CAJA DEL DÍA -->
    <div style="background:var(--gris-dark);border:1.5px solid var(--gris-light);border-radius:16px;padding:16px 18px;margin-bottom:14px;">
      <div class="acord-header" onclick="window._acordToggle('acordCaja')">
        <div style="font-family:'Righteous',cursive;font-size:0.88rem;color:var(--turquesa);letter-spacing:1px;">💰 CAJA DEL DÍA</div>
        <span class="acord-arrow" id="acordCaja-arrow">▼</span>
      </div>
      <div class="acord-body" id="acordCaja-body">
        <div style="height:10px;"></div>
        <div id="finCajaContenido"></div>
      </div>
    </div>

    <!-- 📦 STOCK DE INSUMOS -->
    <div style="background:var(--gris-dark);border:1.5px solid var(--gris-light);border-radius:16px;padding:16px 18px;margin-bottom:14px;">
      <div class="acord-header" onclick="window._acordToggle('acordStock')">
        <div style="font-family:'Righteous',cursive;font-size:0.88rem;color:var(--naranja);letter-spacing:1px;">📦 STOCK DE INSUMOS</div>
        <span class="acord-arrow" id="acordStock-arrow">▼</span>
      </div>
      <div class="acord-body" id="acordStock-body">
        <div style="height:10px;"></div>
        <div id="finStockContenido"></div>
      </div>
    </div>

    <!-- 🔗 RECETAS & DESCUENTO -->
    <div style="background:var(--gris-dark);border:1.5px solid var(--gris-light);border-radius:16px;padding:16px 18px;margin-bottom:14px;">
      <div class="acord-header" onclick="window._acordToggle('acordRecetas')">
        <div style="font-family:'Righteous',cursive;font-size:0.88rem;color:#FFB800;letter-spacing:1px;">🔗 RECETAS & DESCUENTO</div>
        <span class="acord-arrow" id="acordRecetas-arrow">▼</span>
      </div>
      <div class="acord-body" id="acordRecetas-body">
        <div style="height:10px;"></div>
        <div id="finRecetasContenido"></div>
      </div>
    </div>`;

  const db = _getDB();
  _cargarCaja(db);
  _cargarStock(db).then(() => _cargarRecetas(db));
};

// ── Auto-init ────────────────────────────────────────────────────────
(function _init() {
  function _tryInit() {
    if (document.getElementById('finanzasPanelVendedor')) {
      window.finanzasRenderPanel();
    } else {
      setTimeout(_tryInit, 300);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _tryInit);
  } else {
    _tryInit();
  }
})();
