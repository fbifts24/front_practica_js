// ARRAYS

// const array = ['HTML', 'CSS', 'JS']
/* 
const array = new Array(5)

array[0] = 'HTML'
array[1] = 'CSS'
array[2] = 'JS'

console.log(array)
 */

const temasFront = ['HTML', 'CSS', 'JS']

/* const temasFront2 = ['HTML', 'CSS', 'JS']

console.log('Seran lo mismo?', temasFront == temasFront2)

let a = 3

let b = 3

console.log('Y estos?', a == b)
 */
/* 
console.log(temasFront)
console.log(temasFront.length)

temasFront[temasFront.length] = 'ANGULAR'

console.log(temasFront)
console.log(temasFront.length)
 */

let frutas = ['Manzana', 'Pera', 'Banana', 'Naranja', 'Manzana', 'Naranja', 'Banana', 'Pera', 'Tomate']

// METODOS PROPIOS DE LOS ARRAYS

// FILTER
/* 
let filter = frutas.filter((param)=> {
    return param === 'Manzana'
})

console.log(filter)
console.log(typeof filter)
console.log(Array.isArray(filter))

// MAP

let arrayManzanas = ['Manzana', 'Manzana', 'Manzana', 'Manzana', 'Manzana', 'Manzana', 'Manzana']

let arrayNaranjas = arrayManzanas.map(param => {
    if(param == 'Manzana') {
        return 'Naranja'
    }
})

console.log(arrayManzanas)
console.log(arrayNaranjas)
 */

// FIND
/* 
let resultadoFind = frutas.find(param => param == 'Pera')

console.log(resultadoFind)
 */

// FINDINDEX

/* 
let resutladoFindIndex = frutas.findIndex(param => param == 'Naranja')

console.log(resutladoFindIndex)
 */


// POP
/* 
console.log(frutas)

let resultadoPop = frutas.pop()

console.log("Se elimino el elemento: ", resultadoPop)
console.log(frutas)

// SHIFT

let resultadoShift = frutas.shift()

console.log('Se elimino el elemento: ', resultadoShift)
console.log(frutas)
 */

// PUSH
/* 
frutas.push('Sandia')
console.log(frutas)

// UNSHIFT

frutas.unshift('Pomelo', 'Melon')

console.log(frutas)
 */

// FOREACH
/* 
frutas.forEach(fruta => {
    console.log('Foreach', fruta)
}) */


// SORT
/* 
const arrayNumeros = [3, 9, 8, 5, 6, 4, 7, 1, 2]

console.log(arrayNumeros)

console.log(arrayNumeros.sort())
 */

/* 
const arrayNumeros2 = [3, 9, 8, 5, 6, 4, 7, 1, 2, 12, 25, 10, 30, 35, 32, 222]

console.log(arrayNumeros2)

console.log(arrayNumeros2.sort())

console.log(arrayNumeros2.sort((a, b) => a - b))
console.log(arrayNumeros2.sort((a, b) => b - a))
 */





























