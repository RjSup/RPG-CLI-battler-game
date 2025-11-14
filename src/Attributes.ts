// warrior attributes
export function warriorHp(level: number): number {
    return 250 + level  * 8;
}

export function warriorAtk(level: number): number {
    return 15 * level * 2;
}

export function warriorDef(level: number): number {
    return 5 + Math.floor(level / 2);
}

// enemy attributes
export function enemyHp(level: number): number {
    return 250 + level * 5;
}

export function enemyAtk(level: number): number {
    return 25 + level * 3;
}

export function enemyDef(level: number): number {
    return 7 + level * 2;
}