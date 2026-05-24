# 🍽️ VENTA DE COMIDAS - VERSIÓN FINAL

## ✨ CARACTERÍSTICAS NUEVAS

✅ **Cada pedido tiene su propia contraseña única**
✅ **Búsqueda de productos con scroll en tabla**
✅ **Vender con un click desde la tabla**
✅ **Al verificar QR + contraseña, se entrega automáticamente**

---

## 📥 Descargar

`venta_comidas_final.html`

---

## 🎯 USO COMPLETO

### **PASO 1: Cargar Productos** 📦

Pestaña: **"📦 Productos"**

```
Vendedor: Juan García
Producto: Empanadas de carne
Cantidad: 20
Precio: $80

Click: ➕ Agregar Producto
```

Se agregan a la tabla.

---

### **PASO 2: Vender - BÚSQUEDA RÁPIDA** 💳

Pestaña: **"💳 Vender"**

**¿Ves la tabla grande con productos?**

```
🔍 BUSCA EL PRODUCTO PARA VENDER:
[Escribe aquí: Juan, Empanadas, etc]

┌─────────────────────────────────────────┐
│ Vendedor │ Producto      │ Disp │ Precio│
├─────────────────────────────────────────┤
│ Juan     │ Empanadas     │ 20   │ $80   │
│ María    │ Tarta         │ 2    │ $200  │
│ Pedro    │ Postres       │ 15   │ $60   │
└─────────────────────────────────────────┘

Cuando ves el que quieres:
Click en: [Seleccionar]

Automáticamente se rellena en el formulario ↓
```

**O ingresa manualmente:**

```
Cliente: Carlos
Producto: [Empanadas de carne] (autocompletó)
Cantidad: 2

Click: ✅ VENDER
```

---

### **PASO 3: Ticket con QR + Contraseña** 🎫

Se genera automáticamente:

```
═══════════════════════════════════════
        COMPROBANTE DE VENTA
═══════════════════════════════════════

Código: V-0001

Cliente: Carlos
Vendedor: Juan García
Producto: Empanadas de carne
Cantidad: 2 un
Precio: $80 c/u

TOTAL: $160

═══════════════════════════════════════

[QR AQUI - Código cifrado]

🔐 CONTRASEÑA: ABC123XYZ

PARA RETIRAR:
Muestra este QR + contraseña

═══════════════════════════════════════
```

**Lo importante:**
- ✅ QR único
- ✅ Contraseña única (ABC123XYZ)
- ✅ Se imprime o se guarda

---

### **PASO 4: Cliente Vuelve a Retirar** 👤

El cliente:
1. Muestra el ticket
2. O la pantalla con el QR
3. Dice su contraseña (que está en el ticket)

---

### **PASO 5: Verificar QR** ✅

Pestaña: **"✅ Verificar QR"**

```
📱 ESCANEAR QR + CONTRASEÑA DEL PEDIDO

Paso 1: Cliente muestra QR
Paso 2: Vendedor escanea con celular
Paso 3: Copia el código
Paso 4: Pega aquí:

Pega aquí el contenido del QR escaneado:
[CODIGO CIFRADO AQUI]

Paso 5: Ingresa contraseña:

Ingresa la contraseña del pedido (en el ticket):
[ABC123XYZ]

Paso 6: Verifica

Click: ✅ VERIFICAR QR

═══════════════════════════════════════

RESULTADO (automático):

✅ QR VÁLIDO - PEDIDO AUTORIZADO

Código: V-0001
Cliente: Carlos
Vendedor: Juan García
Producto: Empanadas de carne
Cantidad: 2 unidades
Total a pagar: $160

✅ PEDIDO VERIFICADO Y ENTREGADO

═══════════════════════════════════════
```

**¿Qué pasó?**
- ✅ Si coinciden QR + contraseña → VÁLIDO → Marca como ENTREGADO
- ❌ Si no coinciden → INVÁLIDO → No entregar

---

## 🔐 Sistema de Contraseña Única

### **¿Cómo funciona?**

```
ADMIN VENDE:
└─ Genera contraseña única: ABC123XYZ
└─ QR cifrado CON esa contraseña
└─ Imprime ticket con QR + contraseña

CLIENTE LLEGA:
└─ Muestra QR + contraseña

VENDEDOR VERIFICA:
├─ Escanea QR
├─ Ingresa contraseña ABC123XYZ
├─ App descifra QR con esa contraseña
├─ Si descifra bien → ✅ VÁLIDO
└─ Si no → ❌ INVÁLIDO
```

**Seguridad:**
- Cada pedido tiene contraseña diferente
- Sin la contraseña correcta, el QR es inútil
- Imposible falsificar (están cifrados)

---

## 🔍 Búsqueda de Productos

### **En la pestaña "Vender"**

```
🔍 BUSCA EL PRODUCTO PARA VENDER:
[Escribe aquí...]

Escribe:
- Nombre del vendedor: "Juan", "María"
- Nombre del producto: "Empanadas", "Tarta"

La tabla se filtra en tiempo real

Cuando lo ves:
Click en [Seleccionar]

Se autoselecciona en el formulario
```

**Ventajas:**
✅ Búsqueda instantánea
✅ Scroll en tabla (max 500px)
✅ Seleccionar con 1 click
✅ Ya está en el formulario

---

## 📊 Tablas

### **Tabla Productos (Pestaña Productos)**

Muestra:
- Vendedor
- Producto
- Stock disponible
- Vendidos
- Precio
- Estado (OK / POCOS / AGOTADO)
- Botón eliminar

### **Tabla Venta (Pestaña Vender)**

Búsqueda en vivo + botón "Seleccionar"

Muestra:
- Vendedor
- Producto
- Stock disponible
- Precio
- Botón de acción

### **Historial Ventas (Pestaña Vender)**

Muestra todas las ventas:
- Código (V-0001)
- Hora
- Cliente
- Vendedor
- Producto
- Cantidad
- Total
- Estado (ENTREGADO / PENDIENTE)

---

## 📋 Ejemplo Completo del Domingo

```
08:30 - INICIO
├─ Abre: venta_comidas_final.html
└─ Carga productos en pestaña "Productos"

09:00 - CLIENTE 1 COMPRA
├─ Va a pestaña "Vender"
├─ Busca en tabla: "empanadas"
├─ Ve: Juan - Empanadas - 20 disp - $80
├─ Click: [Seleccionar]
├─ Ingresa: Cliente: Carlos, Cantidad: 2
├─ Click: ✅ VENDER
├─ Se abre ticket
├─ Se imprime (QR + contraseña ABC123XYZ)
└─ Carlos se va

09:30 - CLIENTE 2 COMPRA
├─ Busca: "tarta"
├─ Ve: María - Tarta - 2 disp - $200
├─ Click: [Seleccionar]
├─ Ingresa: Cliente: Ana, Cantidad: 1
├─ Click: ✅ VENDER
├─ Imprime (QR + contraseña XYZ789ABC)
└─ Ana se va

10:00 - CARLOS VUELVE A RETIRAR
├─ Muestra ticket con QR
├─ Dice contraseña: ABC123XYZ
├─ Vendedor:
│  ├─ Va a pestaña "Verificar QR"
│  ├─ Escanea QR
│  ├─ Pega código
│  ├─ Ingresa: ABC123XYZ
│  ├─ Click: ✅ VERIFICAR QR
│  ├─ Resultado: ✅ VÁLIDO
│  ├─ Entrega empanadas
│  └─ Sistema marca: ENTREGADO ✅
└─ Carlos se va

10:15 - ANA VUELVE A RETIRAR
├─ Muestra ticket
├─ Dice contraseña: XYZ789ABC
├─ Vendedor:
│  ├─ Va a "Verificar QR"
│  ├─ Escanea QR
│  ├─ Pega código
│  ├─ Ingresa: XYZ789ABC
│  ├─ Click: VERIFICAR
│  ├─ Resultado: ✅ VÁLIDO
│  ├─ Entrega tarta
│  └─ Sistema marca: ENTREGADO ✅
└─ Ana se va

11:00 - RESUMEN
├─ Va a "Resumen"
├─ Ve:
│  ├─ Total: $360
│  ├─ 2 ventas
│  ├─ 2 entregadas ✅
│  ├─ 0 pendientes
│  ├─ Juan: $160
│  └─ María: $200
└─ Click: "Guardar Día y Limpiar"
```

---

## 🎯 Flujo Rápido

```
1. ABRE app
2. CARGA productos (📦)
3. BUSCA en tabla (🔍) → SELECCIONA (1 click)
4. REGISTRA cliente + cantidad
5. VENDE (💳)
6. Se imprime TICKET (QR + contraseña)
7. Cliente VUELVE
8. VENDEDOR escanea QR + ingresa contraseña
9. VERIFICA (✅)
10. ✅ VÁLIDO → ENTREGA
11. Sistema marca ENTREGADO
12. Repite 3-11
13. VER RESUMEN (📊)
14. GUARDAR DÍA (💾)
```

---

## 💡 Ventajas de Esta Versión

✅ **Búsqueda de productos** - No escribes, buscas y cliqueas
✅ **Contraseña única por pedido** - Cada uno diferente
✅ **QR + contraseña** - Doble protección
✅ **Automático** - Al verificar, se marca entregado
✅ **Seguro** - Imposible falsificar
✅ **Rápido** - 5 clicks para vender
✅ **Historial** - Guarda todo automáticamente

---

## 🚀 LISTO PARA USAR

Descargá `venta_comidas_final.html` y úsalo el domingo.

**¡Es la versión final más completa!** 🍽️📱✅

