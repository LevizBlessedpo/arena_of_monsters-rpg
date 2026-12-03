import type { Personagem } from "./index.js";

export function ganharExperiencia(jogador: Personagem, XpGanha: number, inimigo: Personagem): void {
    if (inimigo.vida === 0) {
        jogador.Xp += XpGanha;
        console.log(`O jogador recebeu ${XpGanha} de XP! Por derrotar ${inimigo.nome}`);
        console.log(`O jogador possui agora ${jogador.Xp} de Xp!`);    
    }
}
