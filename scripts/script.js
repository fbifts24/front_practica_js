//  EVENTOS
function cambiarDemo() {

    const original = document.getElementById('demo').innerText;
    // console.log(original)
    document.getElementById('demo').innerText = 'Texto cambiado con JS'

    setTimeout(() => {
        document.getElementById('demo').innerText = original
    }, 2000);

}


function mostrar() {
    document.getElementById("seleccionable").innerHTML = Date();
}

function cambiarEstilo() {
    let cambiaEstilo = document.getElementById('escribime');
    cambiaEstilo.style.color = 'red';
    cambiaEstilo.style.backgroundColor = 'black';
    cambiaEstilo.style.fontWeight = 'bold'

}

function cambiarColor() {
    let label = document.getElementById('label');

    switch (document.getElementById('select').value) {
        case 'rojo':
            label.style.color = 'red'
            label.style.fontWeight = 'bold'
            break;
        case 'verde':
            label.style.color = 'green'
            label.style.fontWeight = 'bold'
            break;
        case 'azul':
            label.style.color = 'blue'
            label.style.fontWeight = 'bold'
            break;
        default:
            break;
    }
}
/* 
function cambiarColorOriginal() {
    label.style.color = 'black';
    label.style.fontWeight = 'normal'
} */

document.getElementById('btn-select').addEventListener('click', () => {
    label.style.color = 'black';
    label.style.fontWeight = 'normal';
});


// Lista asado

function mostrarLista() {
    const arrayLista = ['Carne', 'Chorizo', 'Morcilla', 'Chinchulin', 'Ensalada', 'Bebida', 'Postre', 'Picada', 'Carbon o leña'];

    let items = ''

    for (let index = 0; index < arrayLista.length; index++) {

        setTimeout(() => {
            items += '<li>' + arrayLista[index] + '</li>'

            document.getElementById('lista').innerHTML =

                items

        }, 500 * index);
    }
}



function agregarItem() {
    // Obtener el elemento input
    const input = document.getElementById("itemInput");

    let texto = input.value
    // console.log(texto)

    // valido que el texto no este vacio
    if (texto ==="") {
        alert("ingresar un valor")
        return
    }

    // Busco si ya existe lista dinamica (por id)
    let lista = document.getElementById("listaDinamica")

    if (!lista) { // Si la lista no existe, la creo
        
        // Creo elemento ul
        lista = document.createElement("ul")

        // Asigno id al elemento ul
        lista.id = "listaDinamica"
        
        let contenedor = document.getElementById("contenedorLista")

        contenedor.appendChild(lista)
    }

    // Creo el elemento li
    let li = document.createElement("li")

    //  Guardo el value del input en el li
    li.textContent = texto

    // Agrego el li como hijo de la lista ul
    lista.appendChild(li)

    // Limpio el value del input

    input.value = ""
}
