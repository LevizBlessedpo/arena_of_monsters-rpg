import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { pocaoV1, pocaoV2, pocaoV3, buff1, buff2 } from "./index.js";
import type { Item, Jogador } from "./index.js";

const terminal = createInterface({ input: stdin, output: stdout });

let estoqueMercador: Item[] = [pocaoV1, pocaoV2, pocaoV3, buff1, buff2];
let estoqueCopia = [...estoqueMercador];

export function mostrarMercador(jogador: Jogador, itensDisponiveis: Item[]): void {
    console.log("Boas vindas viajante!");

    for(const item of itensDisponiveis) {
        console.log(`Os itens disponiveis para a compra são ${item.nomeDoItem} - ${item.precoDoItem} Espólios`);
    }

    console.log(`O jogador possui ${jogador.estoqueDeDinheiro} de Espólios!`);
}

export function gerarLoja() {
    let estoqueCopia = [...estoqueMercador];
    let estoqueEmbaralhado = estoqueCopia.sort(() => Math.random() - 0.5);

    const min = 1;
    const max = 5;
    const quantidade = Math.floor(Math.random() * (max - min + 1)) + min;

    return estoqueEmbaralhado.slice(0, quantidade);
}

export async function comprarItem(jogador: Jogador, itemEscolhido: Item, itensDisponiveis: Item[]): Promise<void> {
    
    let escolhaCompra = "";

    while (escolhaCompra !== "2") {
        escolhaCompra = await terminal.question("Tem certeza que deseja comprar esse item? 1 - S, 2 - N");

        switch(escolhaCompra) {
            case "1":
                if (jogador.estoqueDeDinheiro >= itemEscolhido.precoDoItem) {

                    jogador.estoqueDeDinheiro -= itemEscolhido.precoDoItem;

                    const indice = itensDisponiveis.findIndex(item => item === itemEscolhido);

                    if(indice !== -1) {
                        itensDisponiveis.splice(indice, 1);
                    } else {
                        console.log(`Item não encontrado!`);
                    }

                    console.log(`Você comprou o item ${itemEscolhido.nomeDoItem} e agora possui ${jogador.estoqueDeDinheiro} de Espólios`);
                    
                    if (itensDisponiveis.length === 0) {

                        console.log(`Não há itens para serem comprados!`);

                    } else {

                        for(const itens of itensDisponiveis) {
                            console.log(`Os itens disponíveis para a compra são: ${itens.nomeDoItem} - ${itens.precoDoItem} Espólios`);
                        }

                    }


                    return;

                } else {
                    console.log(`Você não possui espólios suficientes para comprar este item!`);
                    break;

                }
            
            case "2":
                break;
                default:
                    console.log(`Ação inválida`);
                    break;
        }
    }
}