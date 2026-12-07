import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { atacar, goblin, jogador, orc, dragao, usarPocao } from "./index.js";
import { ganharExperiencia, subirNivel } from "./experiencia.js";
import { sistemaDinheiro } from "./index.js"; 
import { gerarLoja, mostrarMercador, comprarItem } from "./mercador.js";
import type { Item } from "./index.js";

const terminal = createInterface({ input: stdin, output: stdout });

let escolha = "";
let batalhaAtiva = true;

const inimigos = [goblin, orc, dragao];
let indiceInimigo = 0;
let inimigoAtual = inimigos[indiceInimigo];

while (escolha !== "4" && batalhaAtiva) {
  if (jogador.vida <= 0) {
    console.log(`\n==========================================`);
    console.log(`${jogador.nome} foi derrotado!`);
    console.log(`==========================================\n`);
    break;
  }

  if (!inimigoAtual) {
    console.log(`\n==========================================`);
    console.log(`Parabéns! Você derrotou todos os monstros!`);
    console.log(`==========================================\n`);
    break;
  }

  escolha = await terminal.question(
    "\n------------------------------------------\nEscolha uma ação (1 - Atacar | 2 - Usar poção | 3 - Ver stats | 4 - Sair): ",
  );

  switch (escolha) {
    case "1":
      atacar(jogador, inimigoAtual);

      if (inimigoAtual.vida <= 0) {
        console.log(`\n>> ${inimigoAtual.nome} foi derrotado!`);
        ganharExperiencia(jogador, inimigoAtual.xp, inimigoAtual);
        sistemaDinheiro(jogador, inimigoAtual);
        subirNivel(jogador, 100);

        indiceInimigo++;

        inimigoAtual = inimigos[indiceInimigo];

        if (inimigoAtual) {

          console.log(`\n------------------------------------------`);
          console.log(`Próximo inimigo: ${inimigoAtual.nome} (Vida: ${inimigoAtual.vida}/${inimigoAtual.vidaMaxima} | Ataque: ${inimigoAtual.ataque})`);
          
        } else {
            console.log(`\n==========================================`);
            console.log(`Parabéns! Você venceu todos os monstros!`);
            console.log(`==========================================`);
            batalhaAtiva = false;
            console.log(`\nEste round terminou! Dê uma olhada no shopping de itens.`);

            const itensDisponiveis = gerarLoja();
    
            mostrarMercador(jogador, itensDisponiveis);

            let itemEscolhido: Item | undefined;

            while (!itemEscolhido) {
              const escolhaItem = await terminal.question("Qual item você deseja comprar? Digite seu numero correspondente: ");
              const indice = Number(escolhaItem) - 1;
              const itemEscolhido = itensDisponiveis[indice];

              if (!itemEscolhido) {
                console.log("\nOpção inválida!");

              }
            }
            
            await comprarItem(jogador, itemEscolhido, itensDisponiveis);
        }

      } else {
        atacar(inimigoAtual, jogador);

        if (jogador.vida <= 0) {
          console.log(`\n==========================================`);
          console.log(`${jogador.nome} foi derrotado!`);
          console.log(`==========================================\n`);
          batalhaAtiva = false;
        }
      }

      break;

    case "2":
      usarPocao(jogador);
      break;

    case "3":
      console.log(`\n--- STATUS DO JOGADOR ---`);
      console.log(`Nome: ${jogador.nome} | Nível: ${jogador.nivel}`);
      console.log(`Vida: ${jogador.vida}/${jogador.vidaMaxima} | Ataque: ${jogador.ataque} | Crítico: ${jogador.critico || 0}%`);
      console.log(`Poções: ${jogador.pocoes || 0} | XP: ${jogador.xp} | Espólios: ${jogador.estoqueDeDinheiro}`);

      if (inimigoAtual) {
        console.log(`\n--- STATUS DO INIMIGO ---`);
        console.log(`Nome: ${inimigoAtual.nome} | Nível: ${inimigoAtual.nivel}`);
        console.log(`Vida: ${inimigoAtual.vida}/${inimigoAtual.vidaMaxima} | Ataque: ${inimigoAtual.ataque}`);
      }
      console.log(`-------------------------`);

      break;

    case "4":
      console.log("\nSaindo do jogo...\n");
      batalhaAtiva = false;
      break;

    default:
      console.log("\nAção inválida.");
      break;
  }
}

terminal.close();