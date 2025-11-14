import readline from "readline";

// Create a readline interface for user input
const rl: readline.Interface = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// epxorted function to ask a question and return the user's input as a Promise
export function ask(question: string): Promise<string> {
    return new Promise((resolve) => {
        rl.question(question, (answer) => resolve(answer));
    })
}

// exported function to close the readline interface
export function closeInput(): void {
    rl.close();
}