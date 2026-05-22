# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Project Is

A standalone single-file HTML POS (point-of-sale) application for managing food sales at church events. It requires no build step, no server, and no installed dependencies — open [venta_comidas_final.html](venta_comidas_final.html) directly in any modern browser.

## Running the App

```
# Just open the file in a browser — no server or install needed
start venta_comidas_final.html        # Windows
open venta_comidas_final.html         # macOS
xdg-open venta_comidas_final.html     # Linux
```

There are no build, lint, or test commands. All manual verification is done in the browser.

## Architecture

The entire application lives in **one file**: [venta_comidas_final.html](venta_comidas_final.html) (~1,350 lines of HTML + CSS + JS).

**External CDN dependencies (no local install):**
- [QRCode.js v1.0.0](https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js) — QR code generation
- [CryptoJS v4.1.1](https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.1.1/crypto-js.min.js) — AES encryption/decryption

**State management:** Four global arrays (`vendedores`, `productos`, `ventas`, `historial`) are the source of truth, synced to `localStorage` on every mutation. Keys: `'vendedores'`, `'productos_hoy'`, `'ventas_hoy'`, `'historial_ventas'`.

**Tab structure (5 tabs):**
1. `📦 Productos` — add/manage products and stock
2. `💳 Vender` — record sales, generate tickets with encrypted QR codes
3. `✅ Verificar QR` — decrypt QR with password to mark an order as delivered
4. `📊 Resumen` — daily revenue and delivery summary by vendor
5. `📜 Historial` — archive of previous days

## Security Model

Every sale generates a unique 8-character alphanumeric password. The QR code printed on the ticket contains the order data **AES-encrypted using that password as the key**. Delivery verification works by decrypting the QR with the customer's password — no server, no DB lookup. Functions: `cifrarDatos()` / `descifrarDatos()` (around line 812).

## Key Functions

| Function | Purpose |
|---|---|
| `switchTab(tab)` | Show/hide tab panels |
| `generarPassword()` | 8-char random alphanumeric for each order |
| `agregarProducto()` | Validate and persist a new product |
| `realizarVenta()` | Record sale, decrement stock, create encrypted QR |
| `mostrarTicket()` | Render printable ticket modal with QR |
| `verificarQR()` | Decrypt QR with password; mark as entregado if valid |
| `actualizarResumen()` | Refresh revenue/delivery stats |
| `exportarDiaActual()` | Archive today to historial and clear for next day |

## Conventions

- UI is entirely in Spanish (church volunteer audience).
- Event handlers are inline `onclick="fn()"` in HTML — no `addEventListener` pattern.
- IDs generated with `Date.now()`.
- Timed alerts auto-clear after 3 seconds (`mostrarAlerta()`).
- No automated tests exist; test manually by running the full sale → verify QR flow.
