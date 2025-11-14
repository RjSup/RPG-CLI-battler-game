import { ask, closeInput } from "./Input";
import { Game } from "./Game"

async function main() {
    console.log("Working");
    // Ask the user for their name
    const name: string =  await ask("Enter your name sir! ");

    // start an instance of game
    const game = new Game(name);
    // run the loop
    await game.gameLoop();

    closeInput();
}

main();