import type { Personagem } from "./index.js";

export function ganharExperiencia(jogador: Personagem, XpGanha: number, inimigo: Personagem,): void {
    if (inimigo.vida === 0) {
        jogador.xp += XpGanha;
        console.log(
            `\n[XP] ${jogador.nome} recebeu +${XpGanha} de XP por derrotar ${inimigo.nome}.`,
        );
        console.log(`     XP atual: ${jogador.xp}`);
    }
}

export function subirNivel(jogador: Personagem, xpNecessaria: number): void {
    if (jogador.nivel === 20) {
        return;
    }
    
    while (jogador.xp >= xpNecessaria) {
        jogador.nivel += 1;
        jogador.xp = jogador.xp - xpNecessaria;
        console.log(`\n==========================================`);
        console.log(`LEVEL UP! ${jogador.nome} subiu para o nivel ${jogador.nivel}!`);
        console.log(`XP necessario para o proximo nivel: ${xpNecessaria}`);
        console.log(`XP restante: ${jogador.xp}`);
        console.log(`==========================================\n`);

        if (jogador.nivel <= 5) {
            xpNecessaria = 100;
        } else if (jogador.nivel <= 10) {
            xpNecessaria = 150;
        } else {
            xpNecessaria = 200;
        }
    }
}