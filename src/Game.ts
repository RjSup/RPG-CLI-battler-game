import { Character } from "./Character";
import { Warrior } from "./Warrior";
import { Enemy } from "./Enemy";
import { ask, closeInput } from "./Input";
import { Combat } from "./Combat";

export class Game {
    public currentIndex: number = 0;
    public name: string;
    public isRunning: boolean = true;
    // player
    public charOne: Character;
    // enemies array
    public enemyArena: Character[] = [];

    constructor(name: string) {
        this.name = name;
        this.charOne = new Warrior(name, 1);
        // fill "arena" with enemies to fight
        this.enemyArena.push(new Enemy("Goblin", 1));
        this.enemyArena.push(new Enemy("Goblin Elder", 2));
        this.enemyArena.push(new Enemy("Goblin King", 5));
        this.enemyArena.push(new Enemy("Goblin Demon", 10));
    }

    public async gameLoop(): Promise <void> {
        while (this.isRunning) {
            // show menu
            console.log("\nMain Menu:");
            console.log("1. Fight");
            console.log("2. Show Player & Enemy Stats");
            console.log("3. Quit");
            
            // ask for their choice
            const choice = await ask("Choose an option: ");
            // parse it to int
            const option = parseInt(choice, 10);

            // switch on choice
            switch(option) {
                // - FIGHT
                case 1:
                    // game over no enemies
                    if(this.currentIndex >= this.enemyArena.length) {
                        console.log("Enemies are dead. you win!");
                        this.isRunning = false;
                        break;
                    }

                    // otherwise enter battle loop
                    console.log(`Entering battle ${this.currentIndex + 1} of ${this.enemyArena.length}`);

                    const enemy = this.enemyArena[this.currentIndex];


                    const battle = new Combat(this.charOne, enemy);
                    const result = await battle.battleLoop();

                    // false player died end game
                    if(!result) {
                        console.log("Game Over. You have been defeated.");
                        this.isRunning = false;
                        break;
                    }

                    // player won level up and next enemy
                    this.charOne.levelUp();
                    console.log("Preparing next enemy...\n");

                    this.currentIndex += 1;
                    break;
                
                // - PLAYER & ENEMY STATS
                case 2:
                    console.log("player stats");
                    console.log(this.charOne.printStats());

                    // current enemy
                    if(this.currentIndex < this.enemyArena.length) {
                        console.log("Current enemy: ");
                        console.log(this.enemyArena[this.currentIndex].printStats());
                    } else {
                        console.log("No more enemies");
                    }
                    break;

                // - QUIT
                case 3:
                    console.log("Quitting game...");
                    this.isRunning = false;
                    break;
                
                default:
                    console.log("Invalid input - try again");

            }
        }

        closeInput();
        console.log("Game ended.");
    }
}
