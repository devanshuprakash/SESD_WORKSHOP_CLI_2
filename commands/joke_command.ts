import axios from "axios";
import chalk from "chalk";
import { Command } from "commander";

export class JokeCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("joke")
            .description("Get a random joke from Official Joke API")
            .action(async () => {
                await this.tellJoke();
            });
    }

    async tellJoke() {
        try {
            const res = await axios.get("https://official-joke-api.appspot.com/random_joke");
            console.log(chalk.cyan.bold("😄 " + res.data.setup));
            console.log(chalk.yellow.bold("👉 " + res.data.punchline));
        } catch {
            console.log(chalk.red("Error: Could not fetch a joke right now."));
        }
    }
}
