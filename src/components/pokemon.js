import { html, css, LitElement } from "lit";

export class Pokemon extends LitElement {

    static get properties() {
        return {
            pokemon: { type: Object }
        }
    }

    static styles = css`

        .tarjeta {
            border: 1px solid #ccc;
            padding: 2rem;
            width:200px;
            background:#242424df;
            border-radius: 8px;
            text-align: center;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.4);
            transition: .4s;
            margin-bottom: 1rem;
        }

        .tarjeta:hover{
            transform: scale(1.1);
        }

        img {
            width: 100px;
            height: 100px;
        }
    `;

    render() {
        if (!this.pokemon) {
            return html``;
        }

        return html`
            <div class="tarjeta">
                <h2>${this.pokemon.name}</h2>
                <p>Nº Pokédex: ${this.pokemon.id}</p>
                <img src="${this.pokemon.sprites.front_default}">
                <p>Altura: ${this.pokemon.height} dm</p>
                <p>Peso: ${this.pokemon.weight} kg</p>
                <p>Tipo: ${this.pokemon.types.map(t => t.type.name).join(' , ')}</p>
            </div>
        `;
    }
}

window.customElements.define('wc-pokemon', Pokemon);