import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { pocaoV1, pocaoV2, pocaoV3, buff1, buff2 } from "./index.js";
import type { Item, Jogador } from "./index.js";

const terminal = createInterface({ input: stdin, output: stdout });

let estoqueMercador: Item[] = [pocaoV1, pocaoV2, pocaoV3, buff1, buff2];
let estoqueCopia = [...estoqueMercador];

export function mostrarMercador(jogador: Jogador, itensDisponiveis: Item[]): void {
    console.log(`\n==========================================`);
    console.log(`MERCADOR - Boas-vindas, viajante!`);
    console.log(`==========================================`);

    for(const item of itensDisponiveis) {
        itensDisponiveis.forEach((item, indice) => {
            console.log(`${indice + 1} - ${item.nomeDoItem} - ${item.precoDoItem} Espólios`);
        });
    }

    console.log(`------------------------------------------`);
    console.log(`Seus Espólios: ${jogador.estoqueDeDinheiro}`);
    console.log(`==========================================\n`);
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
        escolhaCompra = await terminal.question("\nTem certeza que deseja comprar esse item? (1 - Sim / 2 - Não): ");

        switch(escolhaCompra) {
            case "1":
                if (jogador.estoqueDeDinheiro >= itemEscolhido.precoDoItem) {

                    jogador.estoqueDeDinheiro -= itemEscolhido.precoDoItem;

                    const indice = itensDisponiveis.findIndex(item => item === itemEscolhido);

                    if(indice !== -1) {
                        itensDisponiveis.splice(indice, 1);
                    } else {
                        console.log(`\nItem não encontrado!`);
                    }

                    console.log(`\n[COMPRA] Você comprou ${itemEscolhido.nomeDoItem}.`);
                    console.log(`         Espólios restantes: ${jogador.estoqueDeDinheiro}\n`);
                    
                    if (itensDisponiveis.length === 0) {

                        console.log(`Não há mais itens disponíveis na loja.`);

                    } else {

                        console.log(`Itens disponíveis para compra:`);
                        for(const itens of itensDisponiveis) {
                            console.log(`- ${itens.nomeDoItem} : ${itens.precoDoItem} Espólios`);
                        }

                    }


                    return;

                } else {
                    console.log(`\nVocê não possui espólios suficientes para comprar este item!`);
                    break;

                }
            
            case "2":
                break;
                default:
                    console.log(`\nAção inválida.`);
                    break;
        }
    }
}