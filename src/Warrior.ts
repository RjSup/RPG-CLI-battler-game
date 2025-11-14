import { warriorAtk, warriorDef, warriorHp } from './Attributes';
import { Character } from './Character'

export class Warrior extends Character {
    constructor(name: string, level: number = 1) {
        // use warrior attributes
        const health = warriorHp(level);
        const atk = warriorAtk(level);
        const def = warriorDef(level);

        super(name, health, level, atk, def, true, false);
    }

    public levelUp() {
        // increase level by 1
        this._level += 1;
        // get updated attributes based on new level
        this.health = warriorHp(this._level);
        this.atk = warriorAtk(this._level);
        this.def = warriorDef(this._level);

        console.log(`${this._name} has leveled up to level ${this._level}!`);
    }
}