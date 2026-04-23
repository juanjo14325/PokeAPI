# PokéAPI - Lit
 Aplicación web para mostrar Pokémon utilizando la API de PokeAPI.

## Descripción
Este proyecto es una Pokédex interactiva que consume la API de [PokeAPI](https://pokeapi.co/) para obtener y mostrar información de Pokémon.

## Tecnologías
- **Lit**
- **Vite**

## Estructura del Proyecto
```
PokeAPI/
index.html: Punto de entrada
package.json: Dependencias
src/
index.css: Estilos globales
components/
 pokemon.js: Componente de tarjeta de Pokémon
boton.js: Componente de navegación
service/
listaPokemon.js: Lista Pokemon
```

## Componentes
### `<wc-pokemon>`
Muestra una tarjeta con la información de un Pokémon:
- Nombre
- Número de Pokédex
- Image
- Altura
- Peso
- Tipo

### `<div-boton>`
Botones de navegación (Anterior/Siguiente).

### `<wc-listapokemon>`
Componente principal que:
- Consume la PokeAPI (endpoint: `/pokemon?limit=10`)
- Obtiene los detalles de cada Pokémon
- Renderiza las tarjetas en una grilla responsiva
- Muestra estado de carga

## Ejecución
```bash
# Instalar dependencias
npm install

# Iniciar servidor 
npm run dev
