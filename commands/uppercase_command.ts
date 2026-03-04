import chalk from "chalk";
import { Command } from "commander";

export class UppercaseCommand {
    private program: Command;

    constructor(program: Command) {
        this.program = program;
    }

    register() {
        this.program
            .command("uppercase <text>")
            .description("Convert a string to entirely uppercase letters")
            .action((text) => {
                console.log(chalk.green.bold("Result: ") + chalk.white(text.toUpperCase()));
            });
    }
}
