import { pocaoV1, pocaoV2, pocaoV3, buff1, buff2 } from "./index.js"
import type { Item, Jogador } from "./index.js";

let estoqueMercador: Item[] = [pocaoV1, pocaoV2, pocaoV3, buff1, buff2];

export function mostrarMercador(jogador: Jogador): void {
    console.log("Boas vindas viajante!");

    for (let itensDisponiveis of estoqueMercador) {
        console.log(`Os itens disponíveis para a compra são: ${itensDisponiveis.nomeDoItem} - ${itensDisponiveis.precoDoItem} Espólios`);
    }
    
    console.log(`O jogador possui atualmente ${jogador.estoqueDeDinheiro} de créditos não utilizados`);
}