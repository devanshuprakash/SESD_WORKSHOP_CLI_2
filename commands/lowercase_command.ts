import chalk from "chalk";
import { Command } from "commander";

export class LowercaseCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("lowercase <text>")
            .description("Convert a string to entirely lowercase letters")
            .action((text) => {
                console.log(chalk.green.bold("Result: ") + chalk.white(text.toLowerCase()));
            });
    }
}
