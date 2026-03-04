import chalk from "chalk";
import { Command } from "commander";

export class WordCountCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("wordcount <text>")
            .description("Count the number of words in a string")
            .action((text) => {
                const trimmed = text.trim();
                const count = trimmed.length === 0 ? 0 : trimmed.split(/\s+/).length;
                console.log(chalk.cyan.bold("📝 Word count: ") + chalk.yellow.bold(count.toString()));
            });
    }
}
