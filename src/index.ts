// Utiliza o interface para definir a estrutura de um personagem
export interface Personagem {
    nome: string;
    vida: number;
    vidaMaxima: number;
    ataque: number;
    nivel: number;
    xp: number;
}

export interface Jogador extends Personagem {
    critico?: number;
    pocoes?: number;
    estoqueDeDinheiro: number;
    xpNecessaria?: number;
}

export interface Inimigo extends Personagem {
    valorDeDerrota: number;
}

export interface Item {
    nomeDoItem: string;
    precoDoItem: number;
    vidaRecuperada?: number;
    buffDeDano?: number;
}

export const pocaoV1: Item = {
    nomeDoItem: "Poção de Cura V1",
    precoDoItem: 15,
    vidaRecuperada: 15
}

export const pocaoV2: Item = {
    nomeDoItem: "Poção de Cura V2",
    precoDoItem: 20,
    vidaRecuperada: 20
}

export const pocaoV3: Item = {
    nomeDoItem: "Poção de Cura V3",
    precoDoItem: 25,
    vidaRecuperada: 25
}

export const buff1: Item = {
    nomeDoItem: "Buff de Lazo",
    precoDoItem: 20,
    buffDeDano: 25
}

export const buff2: Item = {
    nomeDoItem: "Strings Power",
    precoDoItem: 25,
    buffDeDano: 30
}

export let jogador: Jogador = {
    nome: "Cavaleiro de Hojak",
    vida: 70,
    vidaMaxima: 100,
    ataque: 20,
    critico: 20,
    pocoes: 3,
    nivel: 1,
    xp: 0,
    xpNecessaria: 100,
    estoqueDeDinheiro: 5
};

export let goblin: Inimigo = {
    nome: "Goblin",
    vida: 40,
    vidaMaxima: 40,
    ataque: 10,
    nivel: 1,
    xp: 20,
    valorDeDerrota: 10
}

export let orc: Inimigo = {
    nome: "Orc",
    vida: 70,
    vidaMaxima: 70,
    ataque: 15,
    nivel: 5,
    xp: 25,
    valorDeDerrota: 20
}

export let dragao: Inimigo = {
    nome: "Dragão",
    vida: 120,
    vidaMaxima: 120,
    ataque: 20,
    nivel: 10,
    xp: 55,
    valorDeDerrota: 35
}

// Função para atacar um personagem
export function atacar(atacante: Jogador | Inimigo, defensor: Inimigo | Jogador): void {
    if (atacante.vida <= 0) {
        console.log(`\n${atacante.nome} não pode atacar porque está morto.`);
        return;
    }

    if (defensor.vida <= 0) {
        console.log(`\n${defensor.nome} já está morto.`);
        return;
    }

    let dano = atacante.ataque;
    let chanceCritico = 0;

    if ("critico" in atacante) {
        chanceCritico = (atacante.critico || 0) / 100;
    }

    if (Math.random() < chanceCritico) {
        dano *= 2;
        console.log("\n[CRITICO] Ataque crítico!");
    } else {
        console.log("");
    }

    defensor.vida = Math.max(0, defensor.vida - dano); // retorna o valor máximo entre 0 e a vida atual do defensor menos o dano causado

    console.log(`${atacante.nome} atacou ${defensor.nome} e causou ${dano} de dano.`);
    console.log(`Vida de ${defensor.nome}: ${defensor.vida}/${defensor.vidaMaxima}`);
}

// Função para usar poção
export function usarPocao(jogador: Jogador): void {

    if (jogador.vida <= 0) {
        console.log(`\n${jogador.nome} não pode usar poção porque está morto.`);
        return;
    }

    if (!jogador.pocoes || jogador.pocoes <= 0) {
        console.log(`\n${jogador.nome} não tem poções para usar.`);
        return;
    }

    if (jogador.vida >= jogador.vidaMaxima) {
        console.log(`\n${jogador.nome} já está com a vida cheia (${jogador.vida}/${jogador.vidaMaxima}).`);
        return;
    }

    const cura = 30; // quantidade de vida recuperada pela poção

    let vidaAntes = jogador.vida; // armazena a vida antes de usar a poção

    jogador.vida = Math.min(jogador.vidaMaxima, jogador.vida + cura); // retorna o valor mínimo entre a vida máxima do jogador e a vida atual mais a quantidade de vida recuperada pela poção

    jogador.pocoes--;

    console.log(`\n[POCAO] ${jogador.nome} usou uma poção e recuperou +${jogador.vida - vidaAntes} de vida.`);
    console.log(`        Vida atual: ${jogador.vida}/${jogador.vidaMaxima} | Poções restantes: ${jogador.pocoes}`);
}

// Função reponsável por iniciar a batalha entre dois personagens
export function IniciarBatalha(jogador: Jogador, inimigo: Inimigo): void {
    console.log(`\n==========================================`);
    console.log(`BATALHA: ${jogador.nome} vs ${inimigo.nome}`);
    console.log(`==========================================`);

    // Loop de batalha
    while (jogador.vida > 0 && inimigo.vida > 0) {
        atacar(jogador, inimigo);

        if (inimigo.vida <= 0) {
            console.log(`\n${inimigo.nome} foi derrotado!`);
            break;
        }

        atacar(inimigo, jogador);

        if (jogador.vida <= 0) {
            console.log(`\n${jogador.nome} foi derrotado!`);
            break;
        }
    }
}

// função responsável pelo controle de dinheiro do jogador
export function sistemaDinheiro(jogador: Jogador, inimigo: Inimigo): void {
    if (inimigo.vida === 0) {
        jogador.estoqueDeDinheiro += inimigo.valorDeDerrota;
        console.log(`\n[ESPOLIOS] Você derrotou ${inimigo.nome} e recebeu +${inimigo.valorDeDerrota} Espólios.`);
        console.log(`           Saldo atual: ${jogador.estoqueDeDinheiro} Espólios`);
    }
}