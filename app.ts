function simularCaja(precios: number[]): void {
    let subtotal = 0
    let descuento = 0
    let envio = 20
    let textoEnvio = "20$"

    for (let i = 0; i < precios.length; i++){
        let precioFinal = precios[i]

        if(precios[i] >= 100){
            precioFinal = precios[i] * 0.9
            descuento = descuento + 1
        }
        subtotal = subtotal + precioFinal
    }
    if(subtotal >= 250){
        envio = 0
        textoEnvio = "Gratis"
    }
    const total = subtotal + envio
    console.log(`Productos: ${precios. length} | Descuentos: ${descuento} | Total: ${total} | Envio: ${textoEnvio}`)
}

simularCaja([40,120,80])
simularCaja([100,150,80])