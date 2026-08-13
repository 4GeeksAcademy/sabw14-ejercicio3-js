/**
 * Ejercicio: Caja del supermercado
 *
 * OBJETIVO
 * Debes usar: variables, condicionales, una función y un array.
 *
 * ANTES DE PROGRAMAR
 * Recuerda: analiza e identifica el problema antes de escribir código.
 *
 * Recomendación para el análisis:
 * Separa lo que ocurre en CADA producto (¿lleva descuento?) de lo que
 * ocurre UNA sola vez al final (¿el envío es gratis?). Recorre a mano
 * el primer caso de prueba y anota subtotal, descuentos y envío.
 *
 * ENUNCIADO
 * Trabajas en la caja de un supermercado. Recibes un array con el precio
 * de cada producto del carrito y debes calcular lo que paga el cliente.
 *
 * REGLAS
 * 1. Recorre el array de precios.
 * 2. Si un producto cuesta 100 o más, aplica 10% de descuento (paga el 90%).
 * 3. Suma lo que se cobra de cada producto (ya con descuento, si aplica).
 * 4. Cuenta cuántos productos recibieron descuento.
 * 5. Si esa suma es 250 o más, el envío es gratis.
 *    Si no, el envío cuesta 20 y se suma al total.
 * 6. El total final es: suma de productos + envío.
 *
 * MISIÓN
 * Completa simularCaja:
 * - Recibe precios: number[]
 * - Retorna void
 * - Imprime UNA línea con este formato exacto:
 *   "Productos: N | Descuentos: D | Total: $X | Envío: Gratis"
 *   "Productos: N | Descuentos: D | Total: $X | Envío: $20"
 *
 * CASOS DE PRUEBA
 * | precios           | Salida esperada                                              |
 * |-------------------|--------------------------------------------------------------|
 * | [40, 120, 80]     | Productos: 3 | Descuentos: 1 | Total: $248 | Envío: $20      |
 * | [100, 150, 80]    | Productos: 3 | Descuentos: 2 | Total: $305 | Envío: Gratis   |
 *
 * Pista del primer caso:
 *   40 → 40,  120 → 108,  80 → 80  →  suma 228  →  envío 20  →  total 248
 */

function simularCaja(precios: number[]): void {
  // Código aquí
}

// Pruebas
simularCaja([40, 120, 80]);
// Debe mostrar: "Productos: 3 | Descuentos: 1 | Total: $248 | Envío: $20"

simularCaja([100, 150, 80]);
// Debe mostrar: "Productos: 3 | Descuentos: 2 | Total: $305 | Envío: Gratis"