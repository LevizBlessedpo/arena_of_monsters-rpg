import type { Personagem } from "./index.js";

export function ganharExperiencia(jogador: Personagem, XpGanha: number, inimigo: Personagem,): void {
    if (inimigo.vida === 0) {
        jogador.xp += XpGanha;
        console.log(
            `O jogador recebeu ${XpGanha} de XP! Por derrotar ${inimigo.nome}`,
        );
        console.log(`O jogador possui agora ${jogador.xp} de Xp!`);
    }
}

export function subirNivel(jogador: Personagem, xpNecessaria: number): void {
    if (jogador.nivel === 20) {
        return;
    }
    
    while (jogador.xp >= xpNecessaria) {
        jogador.nivel += 1;
        jogador.xp = jogador.xp - xpNecessaria;
        console.log(`O jogador recebeu 1 nivel e agora é nivel: ${jogador.nivel}`);
        console.log(`O Xp necessário para subir de nivel é: ${xpNecessaria}`);
        console.log(`O jogador possui ${jogador.xp} de XP!`);

        if (jogador.nivel <= 5) {
            xpNecessaria = 100;
        } else if (jogador.nivel <= 10) {
            xpNecessaria = 150;
        } else {
            xpNecessaria = 200;
        }
    }
}
