/* var miVar = 'Texto de miVar'

console.log(miVar)

miVar = 8

console.log(miVar)

var miVar = true

console.log(miVar)
 */

// LET

/* let miLet0

console.log(miLet0)

let miLet = 'Texto de miLet'

console.log(miLet)

miLet = 8

console.log(miLet)

let miLet = true

console.log(miLet) */

/* 
//  CONST

const miConst

console.log(miConst)

const miConst = 'Texto de miConst'

console.log(miConst)

miConst = 85

console.log(miConst)

const miConst = true

console.log(miConst)
 */

// SCOPE o ALCANCE -> LET y CONST se comporta igual
/* 
let miLet = 'Texto de miLet'

console.log('Imprimo valor de miLet, el valor es: ', miLet)

function imprimirLet() {
    console.log('Imprimo valor de miLet desde dentro de la funcion, el valor es: ', miLet)
    
    let miLet2 = 'Texto de miLet2'
    
    console.log('Imprimo valor de miLet2 desde dentro de la funcion, el valor es: ', miLet2)
    
    if (miLet2) {
        
        let miLet3 = 'Texto de miLet3'
        
        console.log('Imprimo valor de miLet2 desde dentro del if, el valor es: ', miLet2)
        
        console.log('Imprimo valor de miLet3 desde dentro del if, el valor es: ', miLet3)
    }
    
    // console.log('Imprimo valor de miLet3 desde dentro de la funcion y fuera del if, el valor es: ', miLet3)
    
}

imprimirLet()

// console.log('Imprimo valor de miLet2 desde fuera de la funcion, el valor es: ', miLet2)

// console.log('Imprimo valor de miLet3 desde fuera de la funcion y fuera del if, el valor es: ', miLet3) */


/* const miConst = 'Texto de miConst'

console.log('Imprimo valor de miConst, el valor es: ', miConst)

function imprimirconst() {
    console.log('Imprimo valor de miConst desde dentro de la funcion, el valor es: ', miConst)
    
    const miConst2 = 'Texto de miConst2'
    
    console.log('Imprimo valor de miConst2 desde dentro de la funcion, el valor es: ', miConst2)
    
    if (miConst2) {
        
        const miConst3 = 'Texto de miConst3'
        
        console.log('Imprimo valor de miConst2 desde dentro del if, el valor es: ', miConst2)
        
        console.log('Imprimo valor de miConst3 desde dentro del if, el valor es: ', miConst3)
    }
    
    // console.log('Imprimo valor de miConst3 desde dentro de la funcion y fuera del if, el valor es: ', miConst3)
    
}

imprimirconst()

// console.log('Imprimo valor de miConst2 desde fuera de la funcion, el valor es: ', miConst2)

// console.log('Imprimo valor de miConst3 desde fuera de la funcion y fuera del if, el valor es: ', miConst3) */


// OBJETOS

/* let vendedor = {
    nombre: "carlos",
    apellido: "carles",
    Empresa: "VendoDeTodo SA",
    habilidadesBlandas: ['carisma', 'empatia', 'puntualidad'],
    obtenerNombreCompleto: function () {
        return `El nombre completo de este vendedor es ${this.nombre} ${this.apellido}`
    }
}

console.log(vendedor)

console.log('El tipo de dato de vendedor es: ', typeof vendedor)

console.log(vendedor.nombre)

console.log(vendedor.apellido)

console.log(vendedor.obtenerNombreCompleto())

vendedor.apellido = "sanchez"

console.log(vendedor.apellido)

console.log(vendedor.obtenerNombreCompleto())

vendedor.edad = 56

console.log(vendedor)
 */




// VALORES Y REFERENCIAS

/* let numero = 2
let numero2 = numero

console.log(numero, numero2)

numero = 3

console.log(numero, numero2) */

/* let a = 10

console.log(a)

a = 20
console.log(a)

nombre_variable ----> valor 1
                |
                ----> valor nuevo */


// let numero = 2
// let numero2 = numero

// console.log(numero, numero2)

// numero = 3

// console.log(numero, numero2)

// console.log("*****************************")

// let obj1 = { nombre: "Federico" }

// console.log(obj1)

// let obj2 = obj1

// console.log(obj2)

// obj1.nombre = 'Sol'

// console.log("*****************************")

// console.log(obj1)

// console.log(obj2)



// REFERENCIAS CON LET Y CONST

/* // let obj1 = { nombre: "Federico" }
// console.log(obj1)

// obj1 = 3
// console.log(obj1)

const obj1 = { nombre: "Federico" }
console.log(obj1)

// obj1 = 3
// console.log(obj1)

obj1.nombre = "Sol"
console.log(obj1)

obj1.edad = 35
console.log(obj1)

delete obj1.nombre
console.log(obj1) */