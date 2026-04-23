import { LitElement, html, css } from 'lit';
import '../components/pokemon.js';
import '../components/boton.js';

export class listaPokemon extends LitElement {
  static get properties() {
    return {
    pokemons: {type: Array },
    loading: { type: Boolean }
  }
};

  constructor() {
    super();
    this.pokemons = [];
    this.cargando = false;
  }

  async firstUpdated() {
    await this.fetchPokemons();
  }

  async fetchPokemons() {
    this.cargando = true;

    const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=10&offset=0');
    const data = await res.json();

    const detallePokemon = await Promise.all(
    data.results.map(async (p) => {
        const res = await fetch(p.url);
        return res.json();
    })
    );

    this.pokemons = detallePokemon;
    this.cargando = false;
  }

  render() {
    if (this.cargando) {
      return html`<p>Cargando...</p>`;
    }

    return html`
      <div class="lista">
        <h1>Pokédex</h1> 
        ${this.pokemons.map(p => html`
          <wc-pokemon .pokemon=${p}></wc-pokemon>`)} 
        <div-boton></div-boton>
      </div> 
          `;
  }

  static styles = css`
    :host{
        font-family: sans-serif;
    }
    .lista {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 16px;
      padding: 1rem;
      h1{
        text-align:center;
      }
    }
  `;
}

window.customElements.define('wc-listapokemon', listaPokemon);