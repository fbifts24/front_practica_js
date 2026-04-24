// FUNCIONES

/* 
let numero = 10

function sumar(num) {
    return num + 2
}

let resultado = sumar(numero)

console.log(resultado)

console.log(`Sumo desde sumar, el resultado es ${sumar(numero)}`)


let sumarConArrow = num => {
    return num + 2
}

console.log(`Sumo desde sumarConArrow, el resultado es ${sumarConArrow(numero)}`)


let sumarConArrowPower = num => num + 2

console.log(`Sumo desde sumarConArrowPower, el resultado es ${sumarConArrowPower(numero)}`)
 */


//  CALLBACKS

/* 
function saludar(param1) {
    console.log(`Hola ${param1}`)
}

let nombre = 'Pedro'

saludar(nombre)

function procesarSaludo(param2, callback) {
    
    console.log(`La funcion 'procesasrSaludo' recibio como argumentos a ${param2} y a la funcion 'saludar' como callback, entonces, saludemos a ${param2} utilizando la callback: `)
    
    callback(param2)
}

procesarSaludo(nombre, saludar)
 */


let numero1 = 2

function potenciar(num1) {
    numero1 = num1**2
    return numero1
}

function operar(num2, num3, callback) {
    
    let numero2 = num3 **3 // 27

    setTimeout(callback, 3000, num2); // potenciar, 3000, 5

    console.log(`Numero 1 vale ${numero1} y aun no se ejecuto el callback, entonces el resultado es ${numero1 + numero2}`) // numero1 = 2, resltado = 29

    setTimeout(() => {
        console.log(`Numero1 vale ${numero1} y ya se ejecutó el callback, entonces el resultado es ${numero1 + numero2}`)
    }, 5000)

    // Despues de 3 seg se ejecutó el primer setTimeout entonces Numero1 = 25. Aun no se ejecuto el segundo setTimeout

    // Despues de 5 seg se ejecuta el segundo setTimeout (el primero ya se ejecuto), entonces numero1 = 25 y numero2 = 27. El resultado es 52
}

operar(5, 3, potenciar)