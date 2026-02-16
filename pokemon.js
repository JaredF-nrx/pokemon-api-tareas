// CLASE POKEMON 

class Pokemon {
    constructor(id, nombre, imagen, tipos) {
        this.id = id;
        this.nombre = nombre;
        this.imagen = imagen;
        this.tipos = tipos;
    }
}

// CLASE GESTOR 

class Gestor {
    constructor() {
        this.equipo = [];
        this.cargar();
    }

    agregar(pokemon) {
        const existe = this.equipo.find(p => p.id === pokemon.id);
        if (existe) {
            alert('Ya tienes este Pokémon');
            return;
        }

        this.equipo.push(pokemon);
        this.guardar();
    }

    eliminar(id) {
        this.equipo = this.equipo.filter(p => p.id !== id);
        this.guardar();
    }

    guardar() {
        localStorage.setItem('equipo', JSON.stringify(this.equipo));
    }

    cargar() {
        const datos = localStorage.getItem('equipo');
        if (datos) {
            this.equipo = JSON.parse(datos);
        }
    }
}


// VARIABLES GLOBALES (ES6: const/let)

const gestor = new Gestor();


// BUSCAR EN LA API (ASYNC/AWAIT)


async function agregarPokemon() {
    const input = document.getElementById('buscar');
    const nombre = input.value.toLowerCase().trim();

    if (!nombre) return;

    try {

        document.getElementById('lista').innerHTML = 'Buscando...';


        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
        const data = await response.json();


        const pokemon = new Pokemon(
            data.id,
            data.name,
            data.sprites.front_default,
            data.types.map(t => t.type.name)
        );


        gestor.agregar(pokemon);


        input.value = '';


        mostrarEquipo();

        setTimeout(() => {
            console.log(`${pokemon.nombre} agregado!`);
        }, 1000);

    } catch (error) {
        alert(' No encontré ese Pokémon');
        mostrarEquipo();
    }
}


// POKEMON ALEATORIO


function pokemonRandom() {
    const numero = Math.floor(Math.random() * 150) + 1;
    document.getElementById('buscar').value = numero;
    agregarPokemon();
}

// MOSTRAR EN PANTALLA (DOM

function mostrarEquipo() {
    const lista = document.getElementById('lista');

    if (gestor.equipo.length === 0) {
        lista.innerHTML = '<p>No tienes Pokémon. ¡Busca uno!</p>';
        return;
    }


    lista.innerHTML = '';

    gestor.equipo.forEach(pokemon => {
        const div = document.createElement('div');
        div.className = 'pokemon';

        div.innerHTML = `
            <img src="${pokemon.imagen}">
            <h3>#${pokemon.id} - ${pokemon.nombre}</h3>
            <p>Tipos: ${pokemon.tipos.join(', ')}</p>
            <button onclick="eliminar(${pokemon.id})">Eliminar</button>
        `;

        lista.appendChild(div);
    });
}

// ELIMINAR POKEMON (EVENTO)

function eliminar(id) {
    gestor.eliminar(id);
    mostrarEquipo();
}


mostrarEquipo();

setInterval(() => {
    console.log(`Pokémon en equipo: ${gestor.equipo.length}`);
}, 10000);
