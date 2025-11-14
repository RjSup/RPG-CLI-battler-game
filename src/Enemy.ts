import { enemyDef, enemyHp, enemyAtk } from "./Attributes"
import { Character } from "./Character"

export class Enemy extends Character {
    constructor(name: string, level: number = 1) {
        // use enemy attributes
        const health = enemyHp(level);
        const atk = enemyAtk(level);
        const def = enemyDef(level);

        super(name, health, level, atk, def, true, false);
    }

    public override printStats(): string {
        return `Enemy name: ${this._name}\nlevel: ${this._level}\nhealth: ${this.health}\nattack: ${this.atk}\ndefence: ${this.def}`;
    }
}