// ═══════════════════════════════════════════════════════════════
//  SION · Registro de Ventas — Google Apps Script
// ═══════════════════════════════════════════════════════════════
//
//  INSTALACIÓN:
//  1. Abrí tu Google Sheet
//  2. Extensiones → Apps Script → borrá todo y pegá este archivo
//  3. Seleccioná "setup" en el menú → ▶ Ejecutar → aceptá permisos
//  4. Implementar → Nueva implementación
//       · Tipo: App web
//       · Ejecutar como: Yo
//       · Acceso: Cualquier usuario
//  5. Copiá la URL → pegala en la app (Config)
// ═══════════════════════════════════════════════════════════════

var HOJA_VENTAS  = 'Ventas';
var HOJA_RESUMEN = 'Resumen';

var ENC_VENTAS  = ['Fecha', 'Hora', 'Cliente', 'Pago', 'Producto', 'Cantidad', 'Precio unit.', 'Subtotal', 'Total venta', 'ID venta'];
var ENC_RESUMEN = ['Fecha', 'N° Ventas', 'Total recaudado', 'Productos vendidos'];

// ── SETUP ────────────────────────────────────────────────────────
function setup() {
  obtenerHoja(HOJA_VENTAS,  ENC_VENTAS,  [100,70,150,100,160,80,100,90,100,140], '#1d4ed8');
  obtenerHoja(HOJA_RESUMEN, ENC_RESUMEN, [160,90,140,320],                   '#15803d');
  SpreadsheetApp.getUi().alert('SION configurado ✓\n\nHojas "Ventas" y "Resumen" listas.\nAhora desplegá el script como Web App.');
}

// ── ENTRY POINT ──────────────────────────────────────────────────
function doPost(e) {
  try {
    var datos = JSON.parse(e.postData.contents);

    if (datos.type === 'resumen') {
      escribirResumen(datos);
    } else {
      escribirVenta(datos);
    }

    return respuesta({ ok: true });
  } catch (err) {
    return respuesta({ ok: false, error: err.message });
  }
}

// ── ESCRIBIR VENTA (fila por producto) ───────────────────────────
function escribirVenta(datos) {
  var hoja = obtenerHoja(HOJA_VENTAS, ENC_VENTAS, [100,70,150,100,160,80,100,90,100,140], '#1d4ed8');
  var pago = datos.pago || 'Efectivo';
  datos.lineas.forEach(function(l) {
    hoja.appendRow([datos.fecha, datos.hora, datos.cliente, pago, l.nom, l.qty, l.precio, l.sub, datos.total, datos.id]);
  });
}

// ── ESCRIBIR / ACTUALIZAR RESUMEN ────────────────────────────────
function escribirResumen(datos) {
  var hoja    = obtenerHoja(HOJA_RESUMEN, ENC_RESUMEN, [160,90,140,320], '#15803d');
  var last    = hoja.getLastRow();
  var fila    = -1;

  // buscar si ya existe la fecha para actualizarla
  if (last > 1) {
    var fechas = hoja.getRange(2, 1, last - 1, 1).getValues();
    for (var i = 0; i < fechas.length; i++) {
      if (fechas[i][0] === datos.fecha) { fila = i + 2; break; }
    }
  }

  var prodStr = (datos.productos || []).map(function(p) { return p.nom + ' ×' + p.qty; }).join(', ');
  var row = [datos.fecha, datos.nVentas, datos.total, prodStr];

  if (fila > 0) {
    hoja.getRange(fila, 1, 1, 4).setValues([row]);
  } else {
    hoja.appendRow(row);
    // dar formato a la celda de total
    var totalCell = hoja.getRange(hoja.getLastRow(), 3);
    totalCell.setNumberFormat('$ #,##0');
  }
}

// ── TEST ─────────────────────────────────────────────────────────
function testPost() {
  var venta = {
    id: Date.now(), fecha: 'domingo 25 de mayo', hora: '10:30', cliente: 'Prueba',
    pago: 'Efectivo', total: 7000,
    lineas: [{ nom: 'Empanada', qty: 3, precio: 1000, sub: 3000 },
             { nom: 'Refresco', qty: 2, precio: 2000, sub: 4000 }]
  };
  escribirVenta(venta);

  var resumen = {
    type: 'resumen', fecha: 'domingo 25 de mayo', nVentas: 1,
    total: 7000, productos: [{ nom: 'Empanada', qty: 3 }, { nom: 'Refresco', qty: 2 }]
  };
  escribirResumen(resumen);

  Logger.log('Test OK — revisá las hojas Ventas y Resumen');
}

// ── GET (verificar que está activo) ──────────────────────────────
function doGet(e) {
  var ventas  = Math.max(0, SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_VENTAS)  ? SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_VENTAS).getLastRow()  - 1 : 0);
  var domingos = Math.max(0, SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_RESUMEN) ? SpreadsheetApp.getActiveSpreadsheet().getSheetByName(HOJA_RESUMEN).getLastRow() - 1 : 0);
  return ContentService
    .createTextOutput('SION activo ✓  |  Ventas: ' + ventas + '  |  Domingos: ' + domingos)
    .setMimeType(ContentService.MimeType.TEXT);
}

// ── HELPERS ───────────────────────────────────────────────────────
function obtenerHoja(nombre, encabezados, anchos, color) {
  var ss   = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = ss.getSheetByName(nombre);
  if (!hoja) hoja = ss.insertSheet(nombre);

  if (hoja.getLastRow() === 0) {
    var rango = hoja.getRange(1, 1, 1, encabezados.length);
    rango.setValues([encabezados]);
    rango.setFontWeight('bold');
    rango.setFontColor('#ffffff');
    rango.setBackground(color);
    rango.setHorizontalAlignment('center');
    hoja.setFrozenRows(1);
    anchos.forEach(function(w, i) { hoja.setColumnWidth(i + 1, w); });
  }
  return hoja;
}

function respuesta(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
