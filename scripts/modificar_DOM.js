import { html, css, javascript } from "./lenguajes.js"

let tituloElemento = document.getElementById('titulo')
let subTituloElemento = document.getElementById('subtitulo')
let parrafoElemento = document.getElementById('parrafo')

let enlaces = document.querySelectorAll('a')

enlaces.forEach((enlace) => {
    enlace.addEventListener('click', () => {
        
        enlaces.forEach((param) => {
            param.classList.remove('activo')
        })
        
        enlace.classList.add('activo')
        
        let contenido = obtenerInfo(enlace.textContent)
        //  console.log(contenido)
        
        tituloElemento.innerHTML = contenido.titulo;
        subTituloElemento.innerHTML = contenido.subtitulo;
        parrafoElemento.innerHTML = contenido.parrafo;
    })
})


function obtenerInfo(enlace) {
    let contenido = {
        "HTML": html,
        "CSS": css,
        "JAVASCRIPT": javascript
    }

    return contenido[enlace]
}