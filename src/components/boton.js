import { LitElement, css, html } from "lit";

export class Botones extends LitElement{

    render(){
        return html`
            <button> Anterior </button>
            <button> Siguiente </button>
        `;
    }

    static styles = css`
        button{
        width: 49%;
        background:#242424df;
        padding: 1rem;
        border-radius: 8px;
        text-align: center;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.4);
        }
    `;

}
window.customElements.define('div-boton', Botones);