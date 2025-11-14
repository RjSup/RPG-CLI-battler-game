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

    public override levelUp() {
    // previous level
    const prevLevel = this._level;

    // increase level
    this._level++;

    // get old health percentage
    const oldHealthPercent = this.health / warriorHp(prevLevel);

    // new health scaled + a little bonus, e.g., 10% of max health
    const newMaxHealth = warriorHp(this._level);
    const bonus = Math.floor(newMaxHealth * 0.1); // 10% bonus
    this.health = Math.min(newMaxHealth, newMaxHealth * oldHealthPercent + bonus);

    // update other stats
    this.atk = warriorAtk(this._level);
    this.def = warriorDef(this._level);

    console.log(`${this._name} has leveled up to level ${this._level}!`);
    console.log(`New stats → HP: ${this.health}, ATK: ${this.atk}, DEF: ${this.def}`);
    }
}