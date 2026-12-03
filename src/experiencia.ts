import type { Personagem } from "./index.js";

export function ganharExperiencia(jogador: Personagem, XpGanha: number, inimigo: Personagem,): void {
    if (inimigo.vida === 0) {
        jogador.Xp += XpGanha;
        console.log(
            `O jogador recebeu ${XpGanha} de XP! Por derrotar ${inimigo.nome}`,
        );
        console.log(`O jogador possui agora ${jogador.Xp} de Xp!`);
    }
}

export function subirNivel(jogador: Personagem, XpNecessaria: number): void {
    if (jogador.nivel === 20) {
        return;
    }
    
    while (jogador.Xp >= XpNecessaria) {
        jogador.nivel += 1;
        jogador.Xp = jogador.Xp - XpNecessaria;
        console.log(`O jogador recebeu 1 nivel e agora é nivel: ${jogador.nivel}`);
        console.log(`O Xp necessário para subir de nivel é: ${XpNecessaria}`);
        console.log(`O jogador possui ${jogador.Xp} de XP!`);

        if (jogador.nivel <= 5) {
            XpNecessaria = 100;
        } else if (jogador.nivel <= 10) {
            XpNecessaria = 150;
        } else {
            XpNecessaria = 200;
        }
    }
}
