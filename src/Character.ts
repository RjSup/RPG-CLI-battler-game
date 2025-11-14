export class Character {
    protected _name: string;
    protected health: number;
    public _level: number;
    public atk: number;
    public def: number;
    public isDefending: boolean;
    public isAlive: boolean;

    // construct attributes (only name and health can be init by user)
    constructor(
        name: string,
        health: number = 100,
        level: number, 
        atk: number = 10, 
        def: number = 5, 
        isAlive: boolean = true,
        isDefending: boolean = false
    ) {
        this._name = name;
        this._level = level;

        this.health = health;
        this.atk = atk;
        this.def = def;
        this.isAlive = isAlive;
        this.isDefending = isDefending;
    }

    // getters
    public getName(): string {
        return this._name;
    }

    public getHealth(): number {
        return this.health;
    }

    public getLevel(): number {
        return this._level
    }
    public getAtk(): number {
        return this.atk;
    }

    public getDef(): number {
        return this.def;
    }

    public getIsAlive(): boolean {
        return this.isAlive;
    }

    public getIsDefending(): boolean {
        return this.isDefending
    }

    // setters - dont need they ar set by constructor
    public setDefending(isDefening: boolean) {
        this.isDefending = isDefening;
    }
    
    public takeDmg(damage: number) {
        // if already dead
        if(!this.isAlive) return;


        this.health -= damage;

        // damage take all health
        if(this.health <= 0) {
            this.health = 0;
            this.isAlive = false
            console.log(`${this._name} hass fallen!`);
        } else {
            console.log(`${this._name} has ${this.health} remaining.`)
        }
    }

    public attack(target: Character) {
        // already dead
        if(!this.isAlive) return;

        // attack number - def number * 3
        let damage: number = this.atk - (target.getDef() * 3);
        // ensure damage dont go below 0
        damage = Math.max(0, damage);

        target.takeDmg(damage);
    }

    public defend(attacker: Character) {
        // if nto defening then defend
        if(!this.isDefending) {
            this.isDefending = true;
        }

        console.log(`${this._name} defended ${attacker}'s attack`);
    }

    public levelUp() {
        // increase level by 1
        this._level += 1;
    
        console.log(`${this._name} has leveled up to level ${this._level}!`);
    }

    public printStats(): string {
        return `Character name: ${this._name}\nlevel: ${this._level}\nhealth: ${this.health}\nattack: ${this.atk}\ndefence: ${this.def}`;
    }
}
