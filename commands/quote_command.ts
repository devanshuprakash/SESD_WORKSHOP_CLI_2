import axios from "axios";
import chalk from "chalk";
import { Command } from "commander";

export class QuoteCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("quote")
            .description("Get a random inspirational quote")
            .action(async () => {
                try {
                    const res = await axios.get("https://dummyjson.com/quotes/random");
                    console.log(chalk.italic.yellow(`"${res.data.quote}"`));
                    console.log(chalk.gray(`  — ${res.data.author}`));
                } catch {
                    console.log(chalk.red("Error: Could not fetch a quote right now."));
                }
            });
    }
}
