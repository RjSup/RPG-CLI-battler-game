import { Character } from "./Character";
import { ask } from "./Input";

export class Combat {
    private player: Character;
    private enemy: Character;

    constructor(player: Character, enemy: Character) {
        this.player = player;
        this.enemy = enemy;
    }

    public async battleLoop(): Promise<boolean> {
        console.log("Battle has started");
        console.log(`${this.player.getName()} vs ${this.enemy.getName()}`);

        while(this.player.getHealth() > 0 && this.enemy.getHealth() > 0) {
            // players turn
            console.log("\nYour turn:");
            console.log("1. Attack");
            console.log("2. Defend");
            console.log("3. Run");

            // get user input
            const choice = await ask("Choose an action: ");
            const option: number = parseInt(choice, 10);

            // player attacks
            if(option === 1) {
                this.player.attack(this.enemy);
                console.log(`You attacked ${this.enemy.getName()} for ${this.player.getAtk()} damage\n`);
            }
            
            // player def
            else if(option === 2) {
                console.log(`${this.player.getName()} is defending this turn.\n`);
                this.player.setDefending(true);
            }
            // run away lol
            else if (option === 3) {
                console.log("You fled the battle!");
                return true;
            }

            // is enemy still alive?
            if(this.enemy.getHealth() <= 0) {
                console.log(`You have defeated ${this.enemy.getName()}!`);
                return true;
            }

            // enemy turn
            console.log(`\n${this.enemy.getName()}'s turn:`);

            // enemy 70% chance to attack, 30% defend
            const enemyAction: string = Math.random() < 0.7 ? "attack" : "defend";

            if(enemyAction === "attack") {
                console.log(`${this.enemy.getName()} is attacking!`);

                // is player defending?
                if(this.player.getIsDefending()) {
                    // reduced damage if defending
                    const reducedDmg: number = Math.max(0, this.enemy.getAtk() - (this.player.getDef() * 6));
                    // take the reduced damage
                    this.player.takeDmg(reducedDmg);
                    console.log(`${this.enemy.getName()} attacked you for ${reducedDmg} damage (reduced due to defending)\n`);
                    this.player.setDefending(false);
                }

                // normal atk
                this.enemy.attack(this.player);
                console.log(`${this.enemy.getName()} attacked you for ${this.enemy.getAtk()} damage\n`);

                // check if player is dead
                if(!this.player.getIsAlive()) break;
            } else {
                // enemy def
                this.enemy.setDefending(true);
                console.log(`${this.enemy.getName()} is defending this turn.\n`);
            }

            // reset defending status
            this.enemy.setDefending(false);
            this.player.setDefending(false);    

            // show health status
            console.log(`${this.enemy.getName()} had ${this.enemy.getHealth() } health remaining.`);
            console.log(`${this.player.getName()} had ${this.player.getHealth() } health remaining.`);

        }

        // return is playr alive
        return this.player.getIsAlive();
    }
}